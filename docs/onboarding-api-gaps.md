# Onboarding API gaps (to replace localStorage mocks)

## Authentication and approvals

- `POST /api/v1/registrations` — persist pending org requests server-side
- `POST /api/v1/admin/registrations/{id}/activate` — IoT Admin approval
- `POST /api/v1/auth/login` — role-based auth (IoT Admin vs Customer Admin)
- Password hashing, session/JWT, RBAC

## Customer onboarding progress

- `GET/PUT /api/v1/organizations/{id}/onboarding-progress` — server-persisted wizard state

## Hardware and devices

- `GET /api/v1/organizations/{id}/inventory` — purchased hardware from activation entitlement
- Gateway provisioning and `GET /api/v1/gateways/{id}/connection-status`
- Beacon registration, association, and detection telemetry
- Service entitlement activation after verification

All customer dashboard KPIs require telemetry and alarm APIs scoped to the authenticated organization.