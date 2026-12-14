export const ROLES = {
  IOT_ADMIN: 'iot_admin',
  CUSTOMER_ADMIN: 'customer_admin',
}

export function getMockIotAdminCredentials() {
  return {
    email: (import.meta.env.VITE_MOCK_IOT_ADMIN_EMAIL || 'admin@iotdots.com').trim().toLowerCase(),
    password: import.meta.env.VITE_MOCK_IOT_ADMIN_PASSWORD || 'IoTDotsAdmin!2025',
  }
}