/** Escapes a vCard property value (RFC 6350 §3.4) so commas, semicolons and line breaks stay inside it. */
export function escapeVcardValue(value: string) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/([,;])/g, '\\$1');
}
