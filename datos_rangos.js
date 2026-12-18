/* RANGOS DE REFERENCIA (adulto, orientativos). Formato: "id_medida": [mínimo, máximo, id_patología_si_alto, id_patología_si_bajo]
   Usa null donde no aplique. Edita libremente; las medidas sin rango no generan avisos. */
window.RANGOS = {
  abdominal: { higado_mm: [100, 150, "hepatomegalia", null], coledoco_mm: [0, 6, "dilatacion_via_biliar", null], pared_ves_mm: [0, 3, "colecistitis_aguda", null],
    bazo_mm: [0, 120, "esplenomegalia", null], wirsung: [0, 3, "wirsung_d", null], porta_mm: [0, 13, "hta_portal", null], ao_mm: [0, 30, "aneurisma", null] },
  renal: { rd_long: [90, 120, null, "atrofia_rd"], ri_long: [90, 120, null, "atrofia_ri"], rd_par: [12, 25, null, "atrofia_rd"], ri_par: [12, 25, null, "atrofia_ri"],
    resid_ml: [0, 50, "residuo", null], pared_v: [0, 5, "cistitis", null], prost_g: [0, 30, "prostata", null] },
  pelvica: { utero_l: [60, 90, null, null] },
  transvaginal: { u_l: [60, 90, null, null] },
  tiroides: { td_vol: [4, 10, "bocio_dif", "atrofia"], ti_vol: [4, 10, "bocio_dif", "atrofia"], istmo: [0, 5, "bocio_dif", null], ganglio_mm: [0, 10, "gang_react", null] },
  prostata: { prost_g: [0, 30, "hpb", null], resid_ml: [0, 50, "retencion", null], pared_v: [0, 5, "trabeculada", null] },
  doppler_venoso: { safena_mm: [0, 5, "insuf_magna", null], reflujo_s: [0, 0.5, "insuf_magna", null] },
  obstetrica: { fcf: [110, 170, null, null], ila: [5, 24, "poli", "oligo"], cervix: [25, 60, null, "cervix_c"], tn: [0, 3, "tn_aum", null] },
  transfontanelar: { vent_mm: [0, 10, "hidroc", null] }
};

/* Riñones por separado (derivado de "renal") */
RANGOS.renal_der = {}; RANGOS.renal_izq = {};
Object.keys(RANGOS.renal).forEach(k => {
  const izq = /(^ri_|_ri$)/.test(k), der = /(^rd_|_rd$)/.test(k);
  if (!izq) RANGOS.renal_der[k] = RANGOS.renal[k];
  if (!der) RANGOS.renal_izq[k] = RANGOS.renal[k];
});
delete RANGOS.renal;

/* Reorganización de estudios */
RANGOS.pelvica_fem = RANGOS.pelvica; delete RANGOS.pelvica; delete RANGOS.renal_der; delete RANGOS.renal_izq;
RANGOS.abdomen_trauma = RANGOS.abdominal;
RANGOS.pelvica_masc = RANGOS.prostata_transrectal = { prost_cc: [0, 30, "hpb", null], vpost: [0, 50, "retencion", null], pared_v: [0, 5, "trabeculada", null] };
delete RANGOS.prostata;
RANGOS.obstetrica.cervix = [2.5, 6, null, "cervix_c"];

/* Valores de los apuntes del Dr. (medidas.docx), en las unidades de cada campo */
Object.assign(RANGOS.abdominal, { pared_ves_mm: [0, 5, "colecistitis_aguda", null], porta_mm: [0, 12, "hta_portal", null], ao_mm: [0, 20, null, null], coledoco_mm: [0, 5, "dilatacion_via_biliar", null] });
RANGOS.tiroides.istmo = [0, 6, "bocio_dif", null];
RANGOS.transvaginal.u_l = [60, 100, null, null]; RANGOS.transvaginal.endo = [0, 15, "endo_grueso", null];
RANGOS.pelvica_fem.endo_cm = [0, 1.5, null, null];
RANGOS.mama = { axi_d: [0, 20, "adenomeg_d", null], axi_i: [0, 20, "adenomeg_i", null] };
