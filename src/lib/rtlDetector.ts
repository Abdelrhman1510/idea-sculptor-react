/**
 * Detect if text contains RTL (Right-to-Left) languages
 * Supports Arabic, Hebrew, Urdu, and other RTL scripts
 */
export function isRTLText(text: string): boolean {
  const rtlPattern = /[\u0590-\u08FF\uFB1D-\uFDFD\uFE70-\uFEFC]/g;
  return rtlPattern.test(text);
}

/**
 * Get the text direction based on content
 */
export function getTextDirection(text: string): 'rtl' | 'ltr' {
  return isRTLText(text) ? 'rtl' : 'ltr';
}
