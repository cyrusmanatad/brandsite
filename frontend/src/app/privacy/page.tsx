import { analyticsId, cloudflareToken } from "@/lib/analytics";
import { pageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/site";
import { textLink } from "@/components/ui";
import { email } from "@/lib/content";

export const metadata = pageMetadata("/privacy");

export default function Privacy() {
  return (
    <>
      <PageIntro title="Privacy Policy">
        <p>
          This Privacy Policy explains how I collect, use, store and protect
          your personal information when you visit cyrusmanatad.com or submit a
          project inquiry.
        </p>
        <p>
          I am Cyrus Manatad, the personal information controller responsible
          for the processing of personal information described in this policy.
        </p>
      </PageIntro>
      <article className="mx-auto w-[min(100%_-_2*var(--gutter),780px)] pb-[var(--section)] [&_a]:[overflow-wrap:anywhere] [&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:text-[1.6rem] [&>p+p]:mt-4">
        <p className="text-sm text-bark">
          Last updated <time dateTime="2026-12-22">December 22, 2026</time>
        </p>
        <h2>Information I collect</h2>
        <p>
          When you submit a project inquiry, I collect your name, email address,
          selected service and project description.
        </p>
        <p>
          You may also provide your business name, phone number, budget range
          and preferred project timeline. These fields are optional.
        </p>
        <p>
          The website records when you submit your inquiry and when you agree to
          be contacted about it.
        </p>
        <p>
          When you visit the website, hosting and infrastructure providers may
          process technical information such as your IP address, browser
          information, requested pages and request timestamps.
        </p>
        <p>
          Please do not include passwords, payment card information, sensitive
          personal information or confidential customer records in your inquiry.
        </p>
        <h2>How I use your information</h2>
        <p>I use your personal information to:</p>
        <ul className="my-4 list-disc space-y-2 pl-6">
          <li>Respond to your inquiry.</li>
          <li>Understand your project and business requirements.</li>
          <li>Prepare proposals, estimates and service recommendations.</li>
          <li>Communicate with you about your inquiry or project.</li>
          <li>
            Maintain the availability, reliability and security of the website.
          </li>
          <li>Meet applicable legal obligations.</li>
        </ul>
        <p>Submitting an inquiry does not subscribe you to marketing emails.</p>
        <h2>Legal basis for processing</h2>
        <p>
          I process personal information under the Philippine Data Privacy Act
          of 2012 (Republic Act No. 10173) and other applicable privacy
          requirements.
        </p>
        <p>
          When you request information about my services, I may process your
          information to take steps at your request before entering into a
          service agreement. If you engage my services, I may also process
          information necessary to fulfill our agreement.
        </p>
        <p>
          I may process technical information for my legitimate interests in
          operating and protecting the website, subject to your privacy rights.
        </p>
        <p>
          I also process information when necessary to meet applicable legal
          obligations or when you have given consent for a specific purpose.
        </p>
        <p>
          The inquiry form requires your agreement to be contacted about your
          inquiry. This permission does not extend to unrelated marketing
          communications.
        </p>
        <p>
          Where I rely on your consent, you may withdraw it by contacting me.
          You can manage optional analytics separately using the website’s
          analytics settings when available.
        </p>
        <h2>Who handles your information</h2>
        <p>I personally review and respond to project inquiries.</p>
        <p>
          Your inquiry is stored in the website’s database. I use third-party
          service providers to support website hosting, infrastructure, security
          and email delivery.
        </p>
        <p>
          Cloudflare helps deliver and protect the website and may process
          technical information about your visit.
        </p>
        <p>
          When you use the inquiry form, Cloudflare Turnstile checks that the
          submission comes from a person rather than an automated program. To do
          this, Cloudflare processes technical information about your browser
          and device.
        </p>
        <p>
          When email notifications are enabled, Brevo processes your contact
          details and project information to deliver a notification to my Gmail
          inbox. Google provides the email service I use to receive and manage
          these communications.
        </p>
        <p>
          I may also disclose personal information when required by law or by a
          lawful request from a competent authority.
        </p>
        <h2>International data processing</h2>
        <p>
          Some of the service providers I use may store or process personal
          information outside the Philippines.
        </p>
        <p>
          This may include website infrastructure, security, email delivery and
          optional analytics services.
        </p>
        <h2>How long I keep your information</h2>
        <p>
          The website’s database is configured to run a daily cleanup that
          permanently deletes inquiry records once they are three calendar
          months old, measured from the date of submission.
        </p>
        <p>
          I keep inquiry emails in Gmail while our discussion or project remains
          active. I manually delete them when I no longer need them.
        </p>
        <p>
          The database cleanup does not delete copies held in email accounts,
          system backups, technical logs or third-party email delivery records.
        </p>
        <p>
          These copies may remain for longer, depending on backup management
          practices and the relevant service providers’ retention and deletion
          settings.
        </p>
        <h2>Data security</h2>
        <p>
          I use safeguards to help protect personal information against
          unauthorized access, disclosure, alteration, loss and misuse.
        </p>
        <p>
          These include HTTPS, server-side form validation, measures to limit
          abusive submissions and restricted database access.
        </p>
        <p>
          Although these measures help protect your information, no method of
          electronic transmission or storage can guarantee absolute security.
        </p>
        <h2>Cookies, visitor analytics and technical logs</h2>
        <p>
          The website and its infrastructure providers may use cookies or
          similar technologies where necessary to operate the website and
          protect it against abuse.
        </p>
        <p>
          Hosting and infrastructure providers may also process technical
          request information to maintain availability, investigate problems and
          protect the website against security threats.
        </p>
        <h3 className="mt-6 mb-3">Visitor analytics</h3>
        {analyticsId && (
          <p>
            If you allow analytics, Google Analytics uses cookies to measure
            website visits and page views. The website also records a successful
            inquiry submission as an analytics event without including your form
            answers in that event.
          </p>
        )}
        {cloudflareToken && (
          <p>
            If you allow analytics, Cloudflare Web Analytics measures page
            visits and website performance, including how quickly pages load and
            respond.
          </p>
        )}
        {analyticsId || cloudflareToken ? (
          <>
            <p>
              Analytics are optional. You can browse the website and submit an
              inquiry even if you decline.
            </p>
            <p>
              The website saves your analytics preference in your browser’s
              local storage when available. You can change your preference or
              withdraw consent at any time through{" "}
              <strong>Analytics settings</strong> in the footer.
              {cloudflareToken &&
                " Withdrawing consent reloads the page, so please save any unfinished message first."}
            </p>
          </>
        ) : (
          <p>Visitor analytics are currently disabled.</p>
        )}
        <h2>Your privacy rights</h2>
        <p>Subject to applicable law, you have the right to:</p>
        <ul className="my-4 list-disc space-y-2 pl-6">
          <li>Be informed about how your personal information is processed.</li>
          <li>Request access to your personal information.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request erasure or blocking of your personal information.</li>
          <li>Object to certain processing activities.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Request data portability where applicable.</li>
          <li>Seek compensation for damages as provided by law.</li>
          <li>File a complaint with the National Privacy Commission.</li>
        </ul>
        <p>
          To exercise your rights, please email me at{" "}
          <a className={textLink} href={`mailto:${email}`}>
            {email}
          </a>
          .
        </p>
        <p>
          I may ask for reasonable information to verify your identity before
          acting on a request to help protect your personal information from
          unauthorized disclosure.
        </p>
        <p>
          You can also visit the{" "}
          <a className={textLink} href="https://privacy.gov.ph/">
            National Privacy Commission
          </a>{" "}
          to learn more about your rights or{" "}
          <a
            className={textLink}
            href="https://privacy.gov.ph/file-a-complaint-2/"
          >
            file a complaint
          </a>
          .
        </p>
        <h2>Changes to this Privacy Policy</h2>
        <p>
          I may update this Privacy Policy to reflect changes to the website, my
          data processing practices, service providers or applicable legal
          requirements.
        </p>
        <p>
          The latest version will be available on this page with its revision
          date.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions, concerns or requests regarding your personal
          information, please contact me.
        </p>
        <address className="mt-4 not-italic">
          <strong>Cyrus Manatad</strong>
          <br />
          Personal Information Controller
          <br />
          Email:{" "}
          <a className={textLink} href={`mailto:${email}`}>
            {email}
          </a>
          <br />
          Website:{" "}
          <a className={textLink} href="https://cyrusmanatad.com/">
            cyrusmanatad.com
          </a>
        </address>
      </article>
    </>
  );
}
