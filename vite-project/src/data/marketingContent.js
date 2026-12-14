export const NAV_LINKS = [
  { hash: 'products', label: 'Products' },
  { hash: 'how-it-works', label: 'How it works' },
  { hash: 'customers', label: 'Customers' },
]

export const PRODUCTS = [
  {
    id: 'gw-pro',
    name: 'IoTDots Gateway Pro',
    sku: 'GW-PRO-1',
    tagline: 'Central hub for beacons, sensors, and cloud sync.',
    highlights: ['LTE & Ethernet failover', 'Up to 250 beacons', 'Edge processing'],
  },
  {
    id: 'beacon-pack',
    name: 'Beacon Tag Pack',
    sku: 'BCN-TAG-8',
    tagline: 'Deploy location and asset visibility in minutes.',
    highlights: ['8 long-life tags', 'Sub-meter accuracy', 'Fleet dashboard ready'],
  },
  {
    id: 'env-sensor',
    name: 'Environment Sensor Kit',
    sku: 'ENV-KIT-4',
    tagline: 'Monitor temperature, humidity, and air quality.',
    highlights: ['4 wireless sensors', 'Real-time alerts', 'Compliance reporting'],
  },
]

export const JOURNEY_STEPS = [
  {
    step: 1,
    title: 'Purchase hardware',
    description: 'Order IoTDots gateways and sensors directly or through a partner.',
  },
  {
    step: 2,
    title: 'Activate online',
    description: 'Use your activation code on the public site to register your organization.',
  },
  {
    step: 3,
    title: 'Create your tenant',
    description: 'We provision your dedicated workspace (e.g. yourcompany.iotdots.com).',
  },
  {
    step: 4,
    title: 'Connect gateway',
    description: 'Plug in hardware, scan QR, and assign devices to your organization.',
  },
  {
    step: 5,
    title: 'Discover beacons',
    description: 'The platform detects gateways and linked beacons automatically.',
  },
  {
    step: 6,
    title: 'Enable services',
    description: 'Turn on monitoring, alerts, and integrations included with your purchase.',
  },
]

/** Static examples — not live customer data. */
export const EXAMPLE_CUSTOMERS = [
  {
    id: 'ex-1',
    name: 'Northwind Manufacturing',
    industry: 'Manufacturing',
    tenant: 'northwind.iotdots.com',
    status: 'Registered & verified',
    nextStep: 'Next: connect gateway on-site',
  },
  {
    id: 'ex-2',
    name: 'HelioCare Clinics',
    industry: 'Healthcare',
    tenant: 'heliocare.iotdots.com',
    status: 'Registered & verified',
    nextStep: 'Next: assign beacons to wards',
  },
  {
    id: 'ex-3',
    name: 'CargoLink Logistics',
    industry: 'Logistics',
    tenant: 'cargolink.iotdots.com',
    status: 'Registered & verified',
    nextStep: 'Next: enable fleet alerting',
  },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { hash: 'products', label: 'Hardware' },
      { hash: 'how-it-works', label: 'Activation' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: 'https://example.com/about', label: 'About', external: true },
      { href: 'mailto:support@iotdots.com', label: 'Contact', external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: 'https://example.com/terms', label: 'Terms of Service', external: true },
      { href: 'https://example.com/privacy', label: 'Privacy Policy', external: true },
    ],
  },
]