import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/cookies")({
  component: () => (
    <LegalLayout
      title="Cookie Policy"
      lastUpdated="May 20, 2025"
      sections={[
        { id: "what", title: "1. What are cookies", body: <p>Cookies are small text files stored in your browser. We use them to keep you signed in and to understand how the site is used.</p> },
        { id: "types", title: "2. Cookies we use", body: <ul className="list-disc pl-6 space-y-2"><li><strong>Essential</strong>: authentication, session integrity, CSRF protection.</li><li><strong>Analytics</strong>: privacy-friendly product analytics (anonymised).</li></ul> },
        { id: "control", title: "3. Your choices", body: <p>You can clear or block cookies in your browser settings. Blocking essential cookies will prevent VoteSync from functioning.</p> },
        { id: "contact", title: "4. Contact", body: <p>Questions? <a href="mailto:privacy@votesync.app" className="text-[#A8C7FA]">privacy@votesync.app</a></p> },
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Cookie Policy — VoteSync" }] }),
});
