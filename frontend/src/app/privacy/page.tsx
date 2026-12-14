import type { Metadata } from "next";
import { PageIntro } from "@/components/site";
import { textLink } from "@/components/ui";
import { email } from "@/lib/content";
export const metadata: Metadata = { title: "Privacy Notice" };
export default function Privacy() {
  return (
    <>
      <PageIntro title="Privacy notice">
        <p>
          This notice explains how information submitted through this website is
          used.
        </p>
      </PageIntro>
      <article className="mx-auto w-[min(100%_-_2*var(--gutter),780px)] pb-[var(--section)] [&_a]:[overflow-wrap:anywhere] [&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:text-[1.6rem]">
        <h2>Information you provide</h2>
        <p>
          The project inquiry form collects your name, email, selected service,
          and project description. You may also provide your business name,
          phone number, budget range, and preferred timeline.
        </p>
        <h2>How it is used</h2>
        <p>
          Cyrus Manatad uses this information to respond to your inquiry,
          discuss your requirements, prepare a proposal, and communicate about
          your project. Submitting an inquiry does not subscribe you to
          marketing emails.
        </p>
        <h2>Storage and access</h2>
        <p>
          Inquiries are stored in the website’s backend database. Hosting and
          infrastructure providers may process information as part of operating
          the website. Information is kept for responding to your inquiry and
          related project discussions.
        </p>
        <h2>Your choices</h2>
        <p>
          You can request access, a correction, or deletion of your inquiry
          information by emailing <a className={textLink} href={`mailto:${email}`}>{email}</a>.
          Please avoid including passwords, payment details, or sensitive
          customer records in your message.
        </p>
        <h2>Cookies and analytics</h2>
        <p>
          This website does not currently use advertising trackers or visitor
          analytics. Necessary infrastructure logs may record technical request
          information for operation and security.
        </p>
        <h2>Contact</h2>
        <p>
          For questions about this notice, contact{" "}
          <a className={textLink} href={`mailto:${email}`}>{email}</a>.
        </p>
      </article>
    </>
  );
}
