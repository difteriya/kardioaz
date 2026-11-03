export const ECG_MAX_BYTES = 5 * 1024 * 1024;
export function validateEcgFile(bytes: Uint8Array, name: string, type: string) {
  if (!bytes.length || bytes.length > ECG_MAX_BYTES) throw new Error("Fayl boş olmamalı və 5 MB-dan böyük olmamalıdır.");
  const ext = name.toLowerCase().split(".").pop();
  const isPng = Buffer.from(bytes.subarray(0, 8)).equals(Buffer.from([137,80,78,71,13,10,26,10])) && Buffer.from(bytes.subarray(-12,-8)).toString("hex") === "00000000" && Buffer.from(bytes.subarray(-8,-4)).toString() === "IEND";
  const isJpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 && bytes.at(-2) === 255 && bytes.at(-1) === 217;
  const text = Buffer.from(bytes).toString("latin1");
  const isPdf = text.startsWith("%PDF-") && /%%EOF\s*$/.test(text);
  if (isPdf && /\/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|XFA|RichMedia)\b/i.test(text)) throw new Error("Aktiv məzmunlu PDF qəbul edilmir. Şəkil və ya sadə PDF göndərin.");
  if (isPng && ext === "png" && type === "image/png") return "image/png";
  if (isJpeg && ["jpg", "jpeg"].includes(ext || "") && type === "image/jpeg") return "image/jpeg";
  if (isPdf && ext === "pdf" && type === "application/pdf") return "application/pdf";
  throw new Error("Faylın məzmunu, uzantısı və növü uyğun deyil. PDF, JPG və ya PNG seçin.");
}
