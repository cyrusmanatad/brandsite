"""Exercise remote deployment phase ordering with fake external commands only."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
COMMIT = "a" * 40
BACKEND = "ghcr.io/cyrusmanatad/brandsite-backend@sha256:" + "b" * 64
FRONTEND = "ghcr.io/cyrusmanatad/brandsite-frontend@sha256:" + "c" * 64
MOCK = r'''#!/usr/bin/env python3
import json, os, sys
from pathlib import Path
name=Path(sys.argv[0]).name
args=sys.argv[1:]
scenario=os.environ['SCENARIO']
with open(os.environ['EVENTS'], 'a') as f:
    f.write(json.dumps([name,args])+'\n')
if name=='git':
    if 'rev-parse' in args:
        print(('d' if scenario=='changed-tag' and 'refs/tags/' in args[-1] else 'a')*40)
elif name=='uname': print('x86_64')
elif name=='stat': print('600')
elif name=='df': print('Filesystem 1024-blocks Used Available Capacity Mounted\nfake 10000000 1 9999999 1% /')
elif name=='tar':
    if scenario=='storage-backup': sys.exit(1)
elif name=='curl':
    if scenario=='http-timeout': sys.exit(28)
    if '%{http_code}' in args: print('400' if scenario=='turnstile' else '422',end='')
elif name=='docker':
    if 'config' in args:
        if scenario=='missing-key': sys.exit(1)
        if '--format' in args:
            print(json.dumps({'services':{'brandsite-mail':{'environment':{}},
                'brandsite-frontend':{'environment':{'TURNSTILE_SECRET_KEY':'fixture-only' if scenario.startswith('turnstile') else ''}},
                'brandsite-backend':{'environment':{
                'INQUIRY_NOTIFICATION_TO':'owner@example.com' if scenario=='missing-smtp' else '',
                'APP_KEY':'base64:'+'YQ==' if scenario=='invalid-key' else 'base64:'+'YWFh'*10+'YWE=',
                'DB_USERNAME':'postgres' if scenario=='admin-role' else ('brandsite_user' if scenario=='renamed-role' else 'brandsite_app'),
                'DB_PASSWORD':'fixture-only', 'DB_SCHEMA':'brandsite', 'APP_URL':'https://cyrusmanatad.com'
            }}}}))
    elif 'pull' in args:
        if scenario in ('registry-permission','missing-image'): sys.exit(1)
    elif 'production:verify-database' in args:
        if scenario in ('public-access','admin-role'): sys.exit(1)
    elif 'pg_dump' in args:
        if scenario=='backup': sys.exit(1)
        print('fixture-dump')
    elif 'pg_restore' in args:
        sys.stdin.read()
    elif 'migrate' in args:
        if scenario=='migration': sys.exit(1)
    elif 'tar' in args: print('fixture-storage')
    elif 'schedule:list' in args:
        if scenario != 'missing-retention': print('0 0 * * * php artisan model:prune')
    elif 'exec' in args:
        if scenario=='internal-health': sys.exit(1)
    elif 'inspect' in args:
        fmt=args[-1]
        if 'Architecture' in fmt: print('amd64')
        elif 'revision' in fmt: print(('d' if scenario=='wrong-revision' else 'a')*40)
        else: print('sha256:wrong' if scenario=='wrong-running-image' and args[0]=='inspect' else 'sha256:fixture')
    elif 'ps' in args: print('fixture-container')
'''


class DeploymentTests(unittest.TestCase):
    def exercise(self, scenario, expected_success=False, before_stop=False, repeated=False):
        with tempfile.TemporaryDirectory(prefix="brandsite-deploy-test-") as directory:
            work = Path(directory)
            tools = work / "bin"
            tools.mkdir()
            mock = tools / "mock"
            mock.write_text(MOCK)
            mock.chmod(0o755)
            for command in ("docker", "git", "curl", "uname", "stat", "df", "tar", "sleep"):
                (tools / command).symlink_to(mock)
            (work / ".env.prod").write_text("fixture-only\n")
            events = work / "events"
            script = (ROOT / ".github/scripts/deploy-remote.sh").read_text()
            script = script.replace("/opt/brandsite", str(work))
            environment = dict(os.environ, PATH=f"{tools}:{os.environ['PATH']}",
                               SCENARIO=scenario, EVENTS=str(events))
            for _ in range(2 if repeated else 1):
                result = subprocess.run(["bash", "-s", "--", "v1.1.0", COMMIT, BACKEND, FRONTEND],
                                        input=script, text=True, capture_output=True,
                                        env=environment, timeout=10)
                self.assertEqual(result.returncode == 0, expected_success, result.stderr)
                self.assertEqual("BRANDSITE_DEPLOYMENT_COMPLETE" in result.stdout, expected_success)
                self.assertEqual((work / "releases/current").exists(), expected_success)
                self.assertEqual((work / ".env.images").exists(), expected_success)
            calls = [json.loads(line) for line in events.read_text().splitlines()]
            stops = [args for command, args in calls if command == "docker" and "stop" in args]
            if before_stop:
                self.assertEqual(stops, [])
            for args in stops:
                self.assertEqual(args[-3:], ["brandsite-scheduler", "brandsite-mail", "brandsite-nginx"])
            self.assertFalse(any("build" in args for command, args in calls if command == "docker"))
            if expected_success:
                self.assertIn(f"BACKEND_IMAGE={BACKEND}", (work / ".env.images").read_text())
                self.assertEqual((work / "releases/current").stat().st_mode & 0o777, 0o600)
                if repeated:
                    self.assertTrue(list((work / "releases").glob("previous-*")))

    def test_first_and_repeated_deployment(self):
        self.exercise("success", expected_success=True, repeated=True)

    def test_turnstile_rejection_is_the_expected_inquiry_response(self):
        self.exercise("turnstile", expected_success=True)

    def test_turnstile_secret_without_enforcement_fails(self):
        self.exercise("turnstile-unenforced")

    def test_restricted_role_name_is_configurable(self):
        self.exercise("renamed-role", expected_success=True)

    def test_failures_leave_ingress_running_before_backup(self):
        for scenario in ("changed-tag", "missing-smtp", "missing-key", "invalid-key", "admin-role",
                         "registry-permission", "missing-image", "public-access", "wrong-revision"):
            with self.subTest(scenario=scenario):
                self.exercise(scenario, before_stop=True)

    def test_failures_after_downtime_never_record_success(self):
        for scenario in ("backup", "storage-backup", "migration", "missing-retention", "internal-health", "http-timeout", "wrong-running-image"):
            with self.subTest(scenario=scenario):
                self.exercise(scenario)

    def test_completion_marker_must_be_present(self):
        result = subprocess.run(["grep", "-Fxq", "BRANDSITE_DEPLOYMENT_COMPLETE"],
                                input="SSH ended early\n", text=True)
        self.assertNotEqual(result.returncode, 0)


if __name__ == "__main__":
    unittest.main()
