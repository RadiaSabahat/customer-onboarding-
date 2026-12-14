import { expandHardwareInventory } from './hardwareInventory.js'

function delay(ms = 500) {
  return new Promise((r) => setTimeout(r, ms))
}

export function buildInventoryFromPurchase(hardwareLines) {
  return expandHardwareInventory(hardwareLines ?? [])
}

/** Mock — replace with gateway provisioning API when available. */
export async function checkGatewayConnection(progress) {
  await delay(600)
  const attempt = progress.gateway?._checkCount ?? 0
  const statuses = ['connecting', 'online', 'online']
  const status = statuses[Math.min(attempt, statuses.length - 1)]
  return {
    connectionStatus: status,
    lastSeen: status === 'online' ? new Date().toISOString() : null,
    _checkCount: attempt + 1,
    message:
      status === 'online'
        ? 'Gateway is online (mock). Replace with live device API.'
        : 'Still connecting… retry in a moment.',
  }
}

export async function simulateBeaconDetection(beacons) {
  await delay(400)
  return beacons.map((b, i) => ({
    ...b,
    registrationStatus: b.registrationStatus === 'registered' ? 'registered' : 'pending_registration',
    detectionStatus: i % 2 === 0 ? 'detected' : 'not_detected',
    batteryLevel: 72 + i * 3,
  }))
}