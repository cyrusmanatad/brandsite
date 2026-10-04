<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class VerifyProductionDatabase extends Command
{
    protected $signature = 'production:verify-database';

    protected $description = 'Verify the shared database uses an isolated, restricted Brandsite schema';

    public function handle(): int
    {
        if (config('database.default') !== 'pgsql' || config('database.connections.pgsql.search_path') !== 'brandsite') {
            $this->error('Production requires PostgreSQL with DB_SCHEMA=brandsite.');

            return self::FAILURE;
        }

        $role = DB::selectOne('SELECT rolsuper, rolcreatedb, rolcreaterole FROM pg_roles WHERE rolname = current_user');
        $schema = DB::selectOne('SELECT current_schema() AS name');
        $publicAccess = DB::selectOne("SELECT EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'public' AND has_table_privilege(current_user, format('%I.%I', schemaname, tablename), 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE')) AS allowed");

        if ($schema->name !== 'brandsite' || $role->rolsuper || $role->rolcreatedb || $role->rolcreaterole || $publicAccess->allowed) {
            $this->error('The database role must resolve to brandsite and have no administrator or public-table access.');

            return self::FAILURE;
        }

        $this->info('Brandsite database isolation verified.');

        return self::SUCCESS;
    }
}
