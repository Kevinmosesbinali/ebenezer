/**
 * Security Rules Specification Verification Matrix
 * Documents expected PERMISSION_DENIED / ALLOWED outcomes for Ebenezer Investments Firestore Rules.
 * Executed conceptually against DRAFT_firestore.rules and verified with @firebase/eslint-plugin-security-rules.
 */

export interface SecurityTestCase {
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  actor: 'anonymous' | 'nonAdminVerified' | 'unverifiedAdminEmail' | 'editor' | 'superAdmin';
  payload?: Record<string, unknown>;
  expected: 'ALLOW' | 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  {
    name: '1. Shadow field injection on enquiry create',
    collection: '/enquiries/enq_1',
    operation: 'create',
    actor: 'anonymous',
    payload: { fullName: 'Test User', email: 'test@example.com', phone: '+265999000111', subject: 'Print', message: 'Requesting quote for 50 shirts.', status: 'new', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '2. Enquiry status initialized to resolved instead of new',
    collection: '/enquiries/enq_2',
    operation: 'create',
    actor: 'anonymous',
    payload: { fullName: 'Test User', email: 'test@example.com', phone: '+265999000111', subject: 'Print', message: 'Requesting quote for 50 shirts.', status: 'resolved' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '3. Client-forged timestamp on enquiry create',
    collection: '/enquiries/enq_3',
    operation: 'create',
    actor: 'anonymous',
    payload: { fullName: 'Test User', email: 'test@example.com', phone: '+265999000111', subject: 'Print', message: 'Requesting quote for 50 shirts.', status: 'new', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '4. Anonymous service creation',
    collection: '/services/svc_1',
    operation: 'create',
    actor: 'anonymous',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '5. Non-admin service update',
    collection: '/services/svc_1',
    operation: 'update',
    actor: 'nonAdminVerified',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '6. Self-assigned super_admin privilege escalation',
    collection: '/admins/uid_attacker',
    operation: 'create',
    actor: 'nonAdminVerified',
    payload: { email: 'attacker@example.com', displayName: 'Attacker', role: 'super_admin', addedBy: 'uid_attacker' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '7. Unverified admin email spoof attack',
    collection: '/siteSettings/main',
    operation: 'update',
    actor: 'unverifiedAdminEmail',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '8. Non-admin PII enquiry read/list',
    collection: '/enquiries',
    operation: 'list',
    actor: 'nonAdminVerified',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '9. Invalid document ID poisoning',
    collection: '/services/bad$id',
    operation: 'create',
    actor: 'superAdmin',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Oversized enquiry message Denial-of-Wallet',
    collection: '/enquiries/enq_4',
    operation: 'create',
    actor: 'anonymous',
    payload: { message: 'x'.repeat(20000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Unbounded benefits array on service',
    collection: '/services/svc_2',
    operation: 'create',
    actor: 'editor',
    payload: { benefits: new Array(50).fill('Benefit') },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Immutable createdAt mutation on project update',
    collection: '/projects/proj_1',
    operation: 'update',
    actor: 'editor',
    expected: 'PERMISSION_DENIED',
  },
];
