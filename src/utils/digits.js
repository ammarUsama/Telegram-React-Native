// Some keyboards (e.g. Arabic) type digits as Arabic-Indic (٠-٩) or Extended
// Arabic-Indic (۰-۹) characters instead of plain ASCII 0-9. Numeric inputs
// like the verification code should accept those too, not just ASCII.
const ARABIC_INDIC_OFFSET = '٠'.charCodeAt(0); // U+0660
const EXTENDED_ARABIC_INDIC_OFFSET = '۰'.charCodeAt(0); // U+06F0

export function toAsciiDigits(text) {
  return text.replace(/[٠-٩۰-۹]/g, (char) => {
    const code = char.charCodeAt(0);
    const offset = code >= EXTENDED_ARABIC_INDIC_OFFSET ? EXTENDED_ARABIC_INDIC_OFFSET : ARABIC_INDIC_OFFSET;
    return String(code - offset);
  });
}
