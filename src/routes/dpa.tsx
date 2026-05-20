import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/dpa")({
  component: () => (
    <LegalLayout
      title="Data Processing Agreement"
      lastUpdated="May 20, 2025"
      sections={[
        { id: "parties", title: "1. Parties and scope", body: <p>This Data Processing Agreement ("DPA") is entered into between the customer ("Controller") and VoteSync ("Processor") and forms part of the Terms of Service.</p> },
        { id: "subject", title: "2. Subject matter and duration", body: <p>VoteSync processes personal data on the Controller's behalf for the purpose of providing the VoteSync service. This DPA lasts for the duration of the subscription.</p> },
        { id: "obligations", title: "3. Processor obligations", body: <p>VoteSync will process personal data only on documented instructions from the Controller, ensure confidentiality of personnel, and implement appropriate technical and organisational measures.</p> },
        { id: "subprocessors", title: "4. Sub-processors", body: <p>Current sub-processors: Supabase, Cloudflare, Resend, Expo. VoteSync will give 30 days notice before adding or replacing sub-processors.</p> },
        { id: "transfers", title: "5. International transfers", body: <p>Where personal data is transferred outside the EEA, VoteSync relies on Standard Contractual Clauses or equivalent safeguards.</p> },
        { id: "security", title: "6. Security", body: <p>Measures include AES-256-GCM at rest, TLS 1.3 in transit, mandatory MFA, audit logging, and an annual security review.</p> },
        { id: "breach", title: "7. Personal data breach", body: <p>VoteSync will notify the Controller without undue delay (and within 48 hours) after becoming aware of a breach.</p> },
        { id: "deletion", title: "8. Deletion and return", body: <p>On termination, personal data is returned or deleted within 90 days unless retention is required by law.</p> },
        { id: "audit", title: "9. Audit", body: <p>VoteSync will make available all information necessary to demonstrate compliance and allow for audits conducted by the Controller or an auditor mandated by the Controller.</p> },
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "DPA — VoteSync" }] }),
});
