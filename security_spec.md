# Security Specification: Ebenezer Investments CMS & Public Portal

## 1. Data Invariants

1. **Public Read vs. Admin Write Separation**: Public visitors can read `siteSettings`, `services`, `projects`, `gallery`, and published `news` articles. Only verified administrators (`isAdmin()`) may create, update, or delete corporate CMS records.
2. **Enquiry PII Isolation**: `enquiries` documents contain personal contact details (`fullName`, `email`, `phone`). Public users may `create` an enquiry only if `status == 'new'` and `createdAt == request.time`. Only verified administrators may read (`get`, `list`), update status, or delete enquiries.
3. **RBAC Anti-Escalation**: Only verified Super Administrators (`isSuperAdmin()`) may create, update, or delete records in `admins`. Users cannot self-assign roles (`super_admin` or `editor`).
4. **Immutable Creation Timestamps**: `createdAt` on all timestamped entities cannot be altered after creation (`incoming().createdAt == existing().createdAt`).
5. **Unverified Email Rejection**: Any admin check requires `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Shadow Field Injection on Enquiry**: `{ fullName: "Test User", email: "a@b.com", phone: "+265991234", subject: "Quote", message: "Hello there world", status: "new", isAdmin: true, createdAt: SERVER_TIMESTAMP }` -> Must FAIL (`hasOnly` check).
2. **Pre-Resolved Enquiry Status Spoof**: `{ fullName: "Test User", email: "a@b.com", phone: "+265991234", subject: "Quote", message: "Hello there world", status: "resolved", createdAt: SERVER_TIMESTAMP }` -> Must FAIL (enquiries must initialize with `status == 'new'`).
3. **Backdated Timestamp on Enquiry**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> Must FAIL (`createdAt == request.time`).
4. **Unauthenticated Service Creation**: Anonymous user attempts `create` on `/services/svc1` -> Must FAIL.
5. **Non-Admin Service Update**: Authenticated non-admin user attempts `update` on `/services/svc1` -> Must FAIL.
6. **Self-Assigned Super Admin**: Authenticated non-admin user attempts `create` on `/admins/{myUid}` with `role: "super_admin"` -> Must FAIL.
7. **Unverified Email Admin Spoof**: User with `email == "kevinmosesbinali@gmail.com"` but `email_verified: false` attempts admin write -> Must FAIL.
8. **Blanket Enquiry Read (PII Leak)**: Authenticated non-admin user attempts `get` or `list` on `/enquiries` -> Must FAIL.
9. **Path ID Poisoning**: Request targeting `/services/invalid$id!with/slashes` or 500-char ID -> Must FAIL (`isValidId` check).
10. **Denial-of-Wallet Oversized String**: Enquiry message with 20,000 characters -> Must FAIL (`.size() <= 3000`).
11. **Unbounded Benefits Array**: Service creation with 50 items in `benefits` array -> Must FAIL (`benefits.size() <= 8`).
12. **Immutable Field Tampering**: Admin attempts to modify `createdAt` on an existing `/projects/p1` document -> Must FAIL (`incoming().createdAt == existing().createdAt`).
