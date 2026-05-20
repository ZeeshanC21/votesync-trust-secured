import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/privacy")({
  component: () => (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="May 20, 2025"
      sections={[
        { id: "intro", title: "1. Introduction", body: <p>VoteSync ("we", "us") provides a cryptographic voting platform for organisations. This Privacy Policy explains what personal data we collect, how we use it, and the rights you have over it.</p> },
        { id: "data", title: "2. Data we collect", body: <><p>We collect account data (name, email, organisation), authentication metadata (IP, device, MFA tokens), session content created by you, and product usage telemetry.</p><p>We do not read anonymous vote choices — they are encrypted at rest and we have no key to decrypt them.</p></> },
        { id: "use", title: "3. How we use data", body: <p>To operate, secure, and improve the service; to communicate with you about your account; and to comply with legal obligations.</p> },
        { id: "share", title: "4. Sharing", body: <p>We share data with sub-processors (Supabase, Cloudflare, Resend, Expo) only as required to deliver the service. We do not sell personal data.</p> },
        { id: "retention", title: "5. Retention", body: <p>Account data is retained for the lifetime of your subscription plus 90 days after cancellation. Session data follows your organisation's retention settings.</p> },
        { id: "rights", title: "6. Your rights", body: <p>You may access, correct, export, or delete your personal data at any time by emailing <a href="mailto:privacy@votesync.app" className="text-[#A8C7FA]">privacy@votesync.app</a>.</p> },
        { id: "contact", title: "7. Contact", body: <p>Questions? Email <a href="mailto:privacy@votesync.app" className="text-[#A8C7FA]">privacy@votesync.app</a>.</p> },
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Privacy Policy — VoteSync" }] }),
});
