export type Project = {
  id: string;
  name: string;
  description: string;
  owner: string;
  initials: string;
  team: string;
  status: "Active" | "Planning" | "On hold";
  requests: number;
  updated: string;
  color: string;
};

export const projects: Project[] = [
  { id: "payments", name: "Payments Platform", description: "Modernizing global payment processing and settlement experiences.", owner: "Ava Patel", initials: "AP", team: "Payments", status: "Active", requests: 12, updated: "Oct 27, 2025", color: "bg-indigo-100 text-indigo-800" },
  { id: "customer-hub", name: "Customer Hub", description: "A unified customer profile and self-service experience.", owner: "Noah Williams", initials: "NW", team: "Customer Experience", status: "Active", requests: 8, updated: "Oct 26, 2025", color: "bg-sky-100 text-sky-800" },
  { id: "identity", name: "Identity & Access", description: "Secure authentication, authorization, and account lifecycle services.", owner: "Mia Thompson", initials: "MT", team: "Platform Security", status: "Active", requests: 6, updated: "Oct 24, 2025", color: "bg-violet-100 text-violet-800" },
  { id: "billing", name: "Billing Modernization", description: "Rebuilding invoicing and revenue operations for scale.", owner: "Ethan Brooks", initials: "EB", team: "Finance Systems", status: "Planning", requests: 4, updated: "Oct 22, 2025", color: "bg-amber-100 text-amber-900" },
  { id: "analytics", name: "Analytics Workspace", description: "Self-serve reporting and trusted product insights.", owner: "Jordan Rivera", initials: "JR", team: "Data Products", status: "Active", requests: 3, updated: "Oct 20, 2025", color: "bg-emerald-100 text-emerald-800" },
  { id: "mobile", name: "Mobile App Refresh", description: "A faster, more accessible mobile experience for customers.", owner: "Kai Liu", initials: "KL", team: "Mobile", status: "On hold", requests: 2, updated: "Oct 17, 2025", color: "bg-rose-100 text-rose-800" },
];

export type ChangeRequest = {
  id: string;
  title: string;
  project: string;
  projectId: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "In review" | "UAT in progress" | "Impact assessment" | "Approved" | "Draft";
  requester: string;
  initials: string;
  created: string;
  updated: string;
  justification: string;
  proposed: string;
  impact: string;
  uat: string;
};

export const changeRequests: ChangeRequest[] = [
  { id: "CR-2421", title: "Add multi-currency settlement support", project: "Payments Platform", projectId: "payments", priority: "High", status: "In review", requester: "Ava Patel", initials: "AP", created: "Oct 24, 2025", updated: "18 min ago", justification: "Enterprise customers operating across regions need settlement in their local currency to reduce conversion costs and simplify reconciliation.", proposed: "Extend the settlement service to accept currency preferences, normalize exchange rates at authorization, and expose settlement currency in the reconciliation export.", impact: "Payments API, Settlement worker, Ledger, Finance reporting. Requires a coordinated schema migration and a downstream reporting update.", uat: "4 of 7 test cases passed · 2 pending · 1 blocked" },
  { id: "CR-2418", title: "Customer profile data export", project: "Customer Hub", projectId: "customer-hub", priority: "Medium", status: "UAT in progress", requester: "Noah Williams", initials: "NW", created: "Oct 23, 2025", updated: "1 hour ago", justification: "Support teams need a reliable way to provide customers with a portable copy of their account profile data.", proposed: "Add a scoped export endpoint and an audited self-service action that produces a signed, time-limited archive.", impact: "Customer profile service, Audit events, Object storage. Privacy review complete; load testing remains open.", uat: "6 of 8 test cases passed · 2 pending · 0 blocked" },
  { id: "CR-2415", title: "Update SSO token refresh policy", project: "Identity & Access", projectId: "identity", priority: "Low", status: "Approved", requester: "Mia Thompson", initials: "MT", created: "Oct 22, 2025", updated: "Yesterday", justification: "Short-lived refresh tokens reduce exposure while maintaining a smooth sign-in experience for managed devices.", proposed: "Rotate refresh tokens on use and invalidate the previous token after a configurable grace period.", impact: "Identity gateway and session store. No external API contract changes; support runbook has been updated.", uat: "8 of 8 test cases passed · Ready for release" },
  { id: "CR-2412", title: "Invoice reconciliation automation", project: "Billing Modernization", projectId: "billing", priority: "High", status: "Impact assessment", requester: "Ethan Brooks", initials: "EB", created: "Oct 21, 2025", updated: "Yesterday", justification: "Manual reconciliation is creating avoidable month-end delays and makes exceptions difficult to trace.", proposed: "Match incoming payment events to invoices, produce an exception queue, and retain an auditable decision history.", impact: "Billing engine, Ledger adapter, Finance operations dashboard. Data retention and exception ownership need confirmation.", uat: "UAT plan not started · 12 proposed scenarios" },
  { id: "CR-2409", title: "Add role-based report sharing", project: "Analytics Workspace", projectId: "analytics", priority: "Medium", status: "Draft", requester: "Jordan Rivera", initials: "JR", created: "Oct 20, 2025", updated: "Oct 25, 2025", justification: "Teams need controlled report sharing without broadening workspace access.", proposed: "Allow owners to share reports with named roles and revoke access from the report settings.", impact: "Analytics API, Workspace permissions, Report renderer. Security review requested.", uat: "UAT plan not started" },
  { id: "CR-2405", title: "Retry policy for webhook delivery", project: "Payments Platform", projectId: "payments", priority: "Critical", status: "In review", requester: "Priya Shah", initials: "PS", created: "Oct 18, 2025", updated: "Oct 24, 2025", justification: "Transient downstream failures can currently cause missed partner events and manual recovery work.", proposed: "Introduce bounded exponential backoff, dead-letter visibility, and a controlled replay action.", impact: "Webhook dispatcher, Partner portal, Observability alerts. Operational capacity review is outstanding.", uat: "3 of 6 test cases passed · 1 blocked" },
];

export type ImpactAssessment = {
  id: string;
  title: string;
  project: string;
  owner: string;
  risk: "High" | "Medium" | "Low";
  status: "In progress" | "Needs review" | "Complete";
  modules: string[];
  components: string[];
  dependencies: string[];
  summary: string;
  updated: string;
};

export const impactAssessments: ImpactAssessment[] = [
  { id: "CR-2421", title: "Multi-currency settlement support", project: "Payments Platform", owner: "Ava Patel", risk: "High", status: "In progress", modules: ["Settlement", "Ledger", "Finance reporting"], components: ["settlement-worker", "ledger-api", "recon-export"], dependencies: ["FX rate service", "Finance data pipeline", "Partner bank adapter"], summary: "Cross-service data contract changes and rate precision require coordinated rollout. Finance reporting needs a backfill plan before production enablement.", updated: "18 min ago" },
  { id: "CR-2412", title: "Invoice reconciliation automation", project: "Billing Modernization", owner: "Ethan Brooks", risk: "Medium", status: "Needs review", modules: ["Invoicing", "Ledger", "Operations"], components: ["invoice-matcher", "ledger-adapter", "exception-queue"], dependencies: ["Payment event stream", "Finance ownership mapping"], summary: "New matching workflow touches month-end operations. Exception ownership and retention policy need sign-off before test planning.", updated: "Yesterday" },
  { id: "CR-2405", title: "Webhook delivery retry policy", project: "Payments Platform", owner: "Priya Shah", risk: "High", status: "In progress", modules: ["Webhooks", "Partner portal", "Observability"], components: ["delivery-dispatcher", "dead-letter-store", "replay-console"], dependencies: ["Queue cluster capacity", "Partner rate limits", "Alerting rules"], summary: "Retry volume can rise sharply during partner outages. Capacity limits and replay protections must be validated before rollout.", updated: "Oct 24, 2025" },
  { id: "CR-2415", title: "SSO token refresh policy", project: "Identity & Access", owner: "Mia Thompson", risk: "Low", status: "Complete", modules: ["Authentication", "Session management"], components: ["token-service", "session-store"], dependencies: ["Identity gateway"], summary: "Contained change with backwards-compatible token rotation. Monitoring and rollback instructions are documented.", updated: "Oct 23, 2025" },
];

export type UatCase = {
  id: string;
  changeRequestId: string;
  title: string;
  project: string;
  tester: string;
  initials: string;
  status: "Passed" | "Failed" | "Blocked" | "Not run";
  due: string;
  description: string;
  steps: string[];
};

export const uatCases: UatCase[] = [
  { id: "UAT-0841", changeRequestId: "CR-2421", title: "Settle an international card payment in local currency", project: "Payments Platform", tester: "Kai Liu", initials: "KL", status: "Passed", due: "Oct 29", description: "Verify the settlement service honors a supported customer currency and records the applied exchange rate.", steps: ["Create a test payment for a supported international currency", "Confirm the authorization response includes the settlement currency", "Verify the ledger entry and reconciliation export use the same rate", "Confirm the audit event contains the original and settled amounts"] },
  { id: "UAT-0842", changeRequestId: "CR-2421", title: "Handle an unavailable exchange rate", project: "Payments Platform", tester: "Ava Patel", initials: "AP", status: "Blocked", due: "Oct 29", description: "Confirm a payment is safely held when no current exchange rate is available.", steps: ["Simulate an unavailable FX rate response", "Confirm no settlement is created", "Verify the payment is visible in the exception queue", "Confirm retry is available after rates recover"] },
  { id: "UAT-0838", changeRequestId: "CR-2418", title: "Export profile data with verified identity", project: "Customer Hub", tester: "Noah Williams", initials: "NW", status: "Passed", due: "Oct 28", description: "Validate that a verified customer can request and download a portable profile archive.", steps: ["Sign in as a verified customer", "Request a profile data export", "Confirm the archive link expires as configured", "Verify the export action is recorded in the audit history"] },
  { id: "UAT-0839", changeRequestId: "CR-2418", title: "Prevent access to another customer's export", project: "Customer Hub", tester: "Mia Thompson", initials: "MT", status: "Not run", due: "Oct 30", description: "Check that export archives remain isolated to the requesting account.", steps: ["Request an export for account A", "Authenticate as account B", "Attempt to access account A's archive", "Confirm the request is denied and logged"] },
  { id: "UAT-0827", changeRequestId: "CR-2415", title: "Rotate refresh token on use", project: "Identity & Access", tester: "Jordan Rivera", initials: "JR", status: "Passed", due: "Oct 24", description: "Confirm token rotation preserves a valid session and invalidates the previous credential.", steps: ["Authenticate and obtain a refresh token", "Refresh the session once", "Verify a new token is returned", "Confirm the previous token cannot be reused"] },
  { id: "UAT-0819", changeRequestId: "CR-2405", title: "Retry transient webhook delivery failure", project: "Payments Platform", tester: "Priya Shah", initials: "PS", status: "Failed", due: "Oct 28", description: "Verify bounded retries and dead-letter handling for repeated partner endpoint failures.", steps: ["Configure a partner endpoint to return a transient error", "Trigger a webhook delivery", "Verify backoff attempts stay within configured limits", "Confirm exhausted deliveries appear in the dead-letter view"] },
];