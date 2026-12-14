export function expandHardwareInventory(hardwareLines) {
  const items = []
  for (const line of hardwareLines) {
    for (let i = 0; i < line.quantity; i += 1) {
      const index = i + 1
      const isGateway = line.sku.startsWith('GW')
      items.push({
        id: `${line.sku}-${index}`,
        name: line.quantity > 1 ? `${line.name} #${index}` : line.name,
        sku: line.sku,
        type: isGateway ? 'gateway' : line.sku.startsWith('BCN') ? 'beacon' : 'device',
        model: line.sku,
        serialNumber: `SN-${line.sku}-${String(index).padStart(4, '0')}`,
        activationStatus: 'activated',
        registrationStatus: 'pending',
      })
    }
  }
  return items
}

export function summarizeHardware(hardwareLines) {
  let gateways = 0
  let beacons = 0
  let other = 0
  for (const line of hardwareLines ?? []) {
    if (line.sku.startsWith('GW')) gateways += line.quantity
    else if (line.sku.startsWith('BCN')) beacons += line.quantity
    else other += line.quantity
  }
  return { gateways, beacons, other }
}