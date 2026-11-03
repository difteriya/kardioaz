// Port of the owner's kardio-risk-kalkulyator.html; original file is preserved.
// D'Agostino 2008, lipid model: https://www.framinghamheartstudy.org/fhs-for-researchers/fhs-risk-functions/cardiovascular-disease-10-year-risk/
export type RiskInput = { sex: "m" | "f"; age: number; sbp: number; tc: number; hdl: number; unit: "mmol" | "mgdl"; treated: boolean; smoker: boolean; diabetes: boolean; knownCvd: boolean };
const coefficients = {
  m: { age: 3.06117, tc: 1.12370, hdl: -0.93263, sbpU: 1.93303, sbpT: 1.99881, smk: 0.65451, dm: 0.57367, mean: 23.9802, s0: 0.88936 },
  f: { age: 2.32888, tc: 1.20904, hdl: -0.70833, sbpU: 2.76157, sbpT: 2.82263, smk: 0.52873, dm: 0.69154, mean: 26.1931, s0: 0.95012 },
};
export function calculateRisk(v: RiskInput): number {
  if (v.knownCvd) throw new Error("Bu model mövcud ürək-damar xəstəliyi olan şəxslər üçün nəzərdə tutulmayıb.");
  if (![v.age, v.sbp, v.tc, v.hdl].every(Number.isFinite)) throw new Error("Bütün rəqəm sahələrini düzgün doldurun.");
  if (!Number.isInteger(v.age) || v.age < 30 || v.age > 74) throw new Error("Yaş tam ədədlə 30–74 arasında olmalıdır.");
  if (v.sbp < 90 || v.sbp > 200) throw new Error("Sistolik təzyiq 90–200 mm c.süt. arasında olmalıdır.");
  const tc = v.tc * (v.unit === "mmol" ? 38.67 : 1), hdl = v.hdl * (v.unit === "mmol" ? 38.67 : 1);
  if (tc < 100 || tc > 400 || hdl < 20 || hdl > 100 || hdl >= tc) throw new Error("Xolesterol vahidini yoxlayın: ümumi 100–400, HDL 20–100 mg/dL; HDL ümumi dəyərdən kiçik olmalıdır.");
  const c = coefficients[v.sex];
  if (!c || !["mmol", "mgdl"].includes(v.unit)) throw new Error("Cins və ölçü vahidini seçin.");
  const sum = c.age * Math.log(v.age) + c.tc * Math.log(tc) + c.hdl * Math.log(hdl) + (v.treated ? c.sbpT : c.sbpU) * Math.log(v.sbp) + (v.smoker ? c.smk : 0) + (v.diabetes ? c.dm : 0);
  return 100 * (1 - Math.pow(c.s0, Math.exp(sum - c.mean)));
}
