# IoTDots — Customer onboarding

Public-facing customer registration and product activation for IoTDots hardware.

## Structure

- `vite-project/` — React + Vite web app (landing, registration, mock APIs for now)

## Development

```bash
cd vite-project
npm install
cp .env.example .env   # Windows: copy .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — landing page with **Get Started** routes to `/register`.

### Environment

| Variable | Description |
|----------|-------------|
| `VITE_USE_MOCK_API` | `true` (default) uses mock registration APIs; set `false` when a real backend is available |
| `VITE_API_BASE_URL` | API origin when mocks are disabled (no trailing slash) |

### Mock activation codes (dev)

| Code | Result |
|------|--------|
| `IOT-VALID-2025` | Valid — shows sample hardware summary |
| `IOT-REDEEMED` | Already redeemed |
| `IOT-EXPIRED` | Expired |

Mock duplicate email: `existing@company.com`

### Demo approval flow (localStorage)

1. **Register** at `/register` with code `IOT-VALID-2025` — request saved as **pending**.
2. **IoT Admin sign-in** at `/sign-in` — role **IoT Admin**:
   - Email: `admin@iotdots.com`
   - Password: `IoTDotsAdmin!2025` (override via `VITE_MOCK_IOT_ADMIN_*` in `.env`)
3. Open **Admin → Permissions** — **Activate** the request.
4. **Customer Admin sign-in** — same email/password used at registration.
5. Complete **Welcome → Setup wizard → Dashboard**.

Passwords in localStorage are **demo only**. See [docs/onboarding-api-gaps.md](docs/onboarding-api-gaps.md).

## License

Proprietary — IoTDots.