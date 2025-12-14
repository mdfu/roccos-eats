import { VIVIDPOS_URL } from '../data/constants';

/**
 * Get the VividPOS ordering URL
 */
export function getVividPOSUrl(): string {
  return VIVIDPOS_URL;
}

/**
 * Get a deep link to a specific menu item in VividPOS
 * @param itemId - The VividPOS item ID
 */
export function getVividPOSItemUrl(itemId?: string): string {
  if (!itemId) {
    return VIVIDPOS_URL;
  }
  // VividPOS typically uses query parameters or path segments for item deep linking
  // Adjust this based on actual VividPOS URL structure
  return `${VIVIDPOS_URL}?item=${itemId}`;
}

/**
 * Open VividPOS ordering page
 */
export function openVividPOS(itemId?: string): void {
  const url = itemId ? getVividPOSItemUrl(itemId) : getVividPOSUrl();
  window.open(url, '_blank');
}

