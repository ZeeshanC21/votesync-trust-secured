import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/terms")({
  component: () => (
    <LegalLayout
      title="Terms of Service"
      lastUpdated="May 20, 2025"
      sections={[
        { id: "acceptance", title: "1. Acceptance", body: <p>By using VoteSync, you agree to these Terms. If you are using VoteSync on behalf of an organisation, you confirm that you have authority to bind that organisation.</p> },
        { id: "service", title: "2. The service", body: <p>VoteSync provides cryptographic voting infrastructure including session creation, voting, audit logging, and decision certification.</p> },
        { id: "accounts", title: "3. Accounts and security", body: <p>You are responsible for keeping your credentials and MFA devices secure. Notify us immediately of any suspected unauthorised access.</p> },
        { id: "use", title: "4. Acceptable use", body: <p>You agree not to misuse the service, including attempting to bypass cryptographic controls, conduct fraudulent voting, or interfere with other customers.</p> },
        { id: "billing", title: "5. Billing", body: <p>Subscriptions are billed monthly via Razorpay. Annual plans are available. Past due accounts may be suspended.</p> },
        { id: "termination", title: "6. Termination", body: <p>Either party may terminate with 30 days notice. Upon termination, data is retained for 90 days for export, then deleted.</p> },
        { id: "warranty", title: "7. Warranties & liability", body: <p>The service is provided "as is". Our aggregate liability is capped at fees paid in the prior 12 months.</p> },
        { id: "law", title: "8. Governing law", body: <p>These Terms are governed by the laws of India. Disputes will be resolved in the courts of Bengaluru.</p> },
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Terms of Service — VoteSync" }] }),
});
