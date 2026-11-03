import "server-only";
import sharp from "sharp";
import { PDFDocument, PDFDict, PDFName } from "pdf-lib";
export async function validateEcgStructure(bytes: Buffer, mime: string) {
  try {
    if (mime === "application/pdf") {
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: false, throwOnInvalidObject: true, updateMetadata: false });
      if (pdf.getPageCount() < 1 || pdf.getPageCount() > 50) throw new Error();
      const forbidden = new Set(["JS","JavaScript","AA","OpenAction","Launch","EmbeddedFiles","EmbeddedFile","RichMedia","XFA","AcroForm"]);
      for (const [, object] of pdf.context.enumerateIndirectObjects()) {
        if (object instanceof PDFDict && object.keys().some(key => forbidden.has(key.decodeText()))) throw new Error();
        if (object instanceof PDFDict) { const action = object.get(PDFName.of("S")); if (action instanceof PDFName && forbidden.has(action.decodeText())) throw new Error(); }
      }
    } else {
      const image = sharp(bytes, { limitInputPixels: 20000000, failOn: "error", animated: false });
      const metadata = await image.metadata();
      if (!metadata.width || !metadata.height || (metadata.pages || 1) > 1) throw new Error();
      await image.stats(); // Full decode, not only header sniffing.
    }
  } catch { throw new Error("Faylın quruluşu qəbul edilmir. Bir səhifəlik şəkil və ya ən çox 50 səhifəlik sadə, şifrəsiz PDF seçin."); }
}
