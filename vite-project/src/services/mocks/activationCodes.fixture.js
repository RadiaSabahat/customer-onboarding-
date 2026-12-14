/** @typedef {{ sku: string, name: string, quantity: number }} HardwareLineItem */

/** @type {Record<string, { status: string, hardware?: HardwareLineItem[], purchaseId?: string }>} */
export const ACTIVATION_CODE_FIXTURES = {
  'IOT-VALID-2025': {
    status: 'valid',
    purchaseId: 'PO-88421',
    hardware: [
      { sku: 'GW-PRO-1', name: 'IoTDots Gateway Pro', quantity: 1 },
      { sku: 'BCN-TAG-8', name: 'Beacon Tag (pack of 8)', quantity: 2 },
    ],
  },
  'IOT-REDEEMED': {
    status: 'redeemed',
  },
  'IOT-EXPIRED': {
    status: 'expired',
  },
}