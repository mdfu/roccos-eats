import type { BusinessInfo } from '../types';

export const businessInfo: BusinessInfo = {
  name: "Rocco's Eats",
  address: "2119 Merced St",
  city: "Fresno",
  state: "CA",
  zip: "93721",
  phone: "(559) 555-0123", // Placeholder - update with actual phone
  email: "info@roccoseats.com", // Placeholder - update with actual email
  hours: {
    monday: "7:00 AM - 2:00 PM",
    tuesday: "7:00 AM - 2:00 PM",
    wednesday: "7:00 AM - 2:00 PM",
    thursday: "7:00 AM - 2:00 PM",
    friday: "7:00 AM - 2:00 PM",
    saturday: "8:00 AM - 2:00 PM",
    sunday: "Closed"
  }
};

export const VIVIDPOS_URL = import.meta.env.VITE_VIVIDPOS_URL || 'https://order.vividpos.com/roccos-eats';

