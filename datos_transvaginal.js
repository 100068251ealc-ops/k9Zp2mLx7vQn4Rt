/* Estudio: Pélvica Transvaginal. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "transvaginal",
  "title": "Pélvica Transvaginal",
  "icon": "fa-solid fa-venus",
  "normalSections": {
    "header": "SONOGRAFIA PELVICA TRANSVAGINAL",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR ENDOCAVITARIO POR VÍA TRANSVAGINAL, CON VEJIGA VACÍA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE.",
    "utero": "UTERO: Anteversoflexionado, de forma, tamaño y contornos regulares ({u_l} x {u_ap} x {u_t} mm). Miometrio homogéneo.",
    "endometrio": "ENDOMETRIO: Línea endometrial de {endo} mm de espesor, acorde a la fase del ciclo. Cavidad libre.",
    "cuello": "CERVIX: De morfología y ecoestructura normales.",
    "ovd": "OVARIO DERECHO: Tamaño y ecoestructura normales ({od} mm), con folículos de aspecto fisiológico.",
    "ovi": "OVARIO IZQUIERDO: Tamaño y ecoestructura normales ({oi} mm), con folículos de aspecto fisiológico.",
    "fondo": "FONDO DE SACO: Libre de colecciones. Anexos sin masas.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO ULTRASONOGRAFICO PELVICO TRANSVAGINAL DENTRO DE LIMITES NORMALES.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "u_l",
      "label": "Útero L (mm)",
      "default": "74"
    },
    {
      "id": "u_ap",
      "label": "Útero AP (mm)",
      "default": "38"
    },
    {
      "id": "u_t",
      "label": "Útero T (mm)",
      "default": "44"
    },
    {
      "id": "endo",
      "label": "Endometrio (mm)",
      "default": "7"
    },
    {
      "id": "od",
      "label": "Ovario D (mm)",
      "default": "28x19"
    },
    {
      "id": "oi",
      "label": "Ovario I (mm)",
      "default": "29x18"
    },
    {
      "id": "les",
      "label": "Lesión (mm)",
      "default": "24"
    },
    {
      "id": "les_loc",
      "label": "Ubic. lesión",
      "default": "cara posterior"
    },
    {
      "id": "sg_mm",
      "label": "Saco gestacional (mm)",
      "default": "10"
    },
    {
      "id": "lcn",
      "label": "LCN (mm)",
      "default": "8"
    },
    {
      "id": "fcf",
      "label": "FCF (lpm)",
      "default": "150"
    },
    {
      "id": "eg",
      "label": "Edad gest.",
      "default": "6 sem"
    },
    {
      "id": "les_d",
      "label": "Lesión derecho (mm)",
      "default": ""
    },
    {
      "id": "les_i",
      "label": "Lesión izquierdo (mm)",
      "default": ""
    },
    {
      "id": "med",
      "label": "Medida de la lesión (cm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "mioma",
      "category": "Útero",
      "label": "Mioma uterino",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: Aumentado de tamaño, contornos lobulados, con nódulo sólido hipoecoico de {les} mm en {les_loc}, con sombra acústica.",
      "conclusionText": "LEIOMIOMA UTERINO DE {les} MM EN {les_loc}."
    },
    {
      "id": "adeno",
      "category": "Útero",
      "label": "Adenomiosis",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: Globuloso, con miometrio heterogéneo, quistes miometriales subendometriales y asimetría de las paredes.",
      "conclusionText": "HALLAZGOS COMPATIBLES CON ADENOMIOSIS."
    },
    {
      "id": "retro",
      "category": "Útero",
      "label": "Útero retroverso",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: En retroversoflexión, de forma y tamaño normales ({u_l} x {u_ap} x {u_t} mm).",
      "conclusionText": "UTERO EN RETROVERSOFLEXION."
    },
    {
      "id": "cesarea",
      "category": "Útero",
      "label": "Cicatriz de cesárea con nicho",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: Defecto en la cicatriz de histerotomía previa con nicho en la pared anterior del istmo.",
      "conclusionText": "NICHO DE CICATRIZ DE CESAREA."
    },
    {
      "id": "endo_grueso",
      "category": "Endometrio",
      "label": "Engrosamiento endometrial",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Engrosado, de {endo} mm, ecogénico y homogéneo.",
      "conclusionText": "ENGROSAMIENTO ENDOMETRIAL ({endo} MM). CORRELACIONAR CON CICLO/CLINICA."
    },
    {
      "id": "polipo_end",
      "category": "Endometrio",
      "label": "Pólipo endometrial",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Imagen focal hiperecogénica de {les} mm con vaso nutricio central, que protruye en la cavidad.",
      "conclusionText": "IMAGEN COMPATIBLE CON POLIPO ENDOMETRIAL DE {les} MM."
    },
    {
      "id": "diu",
      "category": "Endometrio",
      "label": "DIU en cavidad",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Dispositivo intrauterino hiperecogénico con sombra acústica, ubicado en la cavidad endometrial.",
      "conclusionText": "DISPOSITIVO INTRAUTERINO EN CAVIDAD."
    },
    {
      "id": "naboth",
      "category": "Cérvix",
      "label": "Quistes de Naboth",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "CERVIX: Imágenes anecoicas redondeadas, de paredes finas, compatibles con quistes de Naboth.",
      "conclusionText": "QUISTES DE NABOTH."
    },
    {
      "id": "poliq",
      "category": "Ovarios",
      "label": "Ovarios poliquísticos (bilateral)",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Aumentado de tamaño con múltiples folículos periféricos (>12) y estroma central incrementado.",
      "conclusionText": "MORFOLOGÍA POLIQUÍSTICA EN OVARIO DERECHO."
    },
    {
      "id": "quiste_od",
      "category": "Ovarios",
      "label": "Quiste simple OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Imagen quística anecoica de paredes finas de {les_d} mm.",
      "conclusionText": "QUISTE SIMPLE DEL OVARIO DERECHO DE {les_d} MM."
    },
    {
      "id": "quiste_oi",
      "category": "Ovarios",
      "label": "Quiste simple OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Imagen quística anecoica de paredes finas de {les_i} mm.",
      "conclusionText": "QUISTE SIMPLE DEL OVARIO IZQUIERDO DE {les_i} MM."
    },
    {
      "id": "hemo_od",
      "category": "Ovarios",
      "label": "Quiste hemorrágico OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Quiste de {les_d} mm con ecos internos en patrón reticular, sin flujo interno.",
      "conclusionText": "QUISTE HEMORRAGICO OVARIO DERECHO DE {les_d} MM."
    },
    {
      "id": "endometrioma",
      "category": "Ovarios",
      "label": "Endometrioma OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Lesión quística de {les_i} mm con ecos homogéneos de bajo nivel en vidrio esmerilado.",
      "conclusionText": "ENDOMETRIOMA OVARIO IZQUIERDO DE {les_i} MM."
    },
    {
      "id": "hidrosalpinx",
      "category": "Anexos",
      "label": "Hidrosálpinx",
      "type": "checkbox",
      "replacesKey": "fondo",
      "textActive": "ANEXOS: Estructura tubular anecoica con tabiques incompletos, compatible con hidrosálpinx.",
      "conclusionText": "HIDROSALPINX."
    },
    {
      "id": "douglas",
      "category": "Anexos",
      "label": "Líquido libre en Douglas",
      "type": "checkbox",
      "replacesKey": "fondo",
      "textActive": "FONDO DE SACO: Presencia de líquido libre anecoico en cantidad moderada.",
      "conclusionText": "LIQUIDO LIBRE EN FONDO DE SACO DE DOUGLAS."
    },
    {
      "id": "dermoide_tv",
      "category": "Ovarios",
      "label": "Quiste dermoide OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Lesión de {les_d} mm con área hiperecogénica, sombra acústica y líneas ecogénicas.",
      "conclusionText": "TERATOMA MADURO OVARIO DERECHO DE {les_d} MM."
    },
    {
      "id": "hematometra_tv",
      "category": "Endometrio",
      "label": "Hematómetra",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Cavidad distendida con contenido hipoecoico homogéneo.",
      "conclusionText": "HEMATOMETRA."
    },
    {
      "id": "submucoso",
      "category": "Útero",
      "label": "Mioma submucoso",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: Nódulo hipoecoico de {les} mm que protruye en la cavidad endometrial.",
      "conclusionText": "MIOMA SUBMUCOSO DE {les} MM."
    },
    {
      "id": "polipo_cx",
      "category": "Cérvix",
      "label": "Pólipo endocervical",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "CERVIX: Imagen ovalada hiperecogénica en el canal endocervical de {les} mm.",
      "conclusionText": "POLIPO ENDOCERVICAL DE {les} MM."
    },
    {
      "id": "emb_temprano",
      "category": "Embarazo temprano",
      "label": "Embarazo intrauterino",
      "type": "select",
      "options": [
        "Sin hallazgo",
        "Saco gestacional",
        "Saco vitelino",
        "Embrión",
        "Feto"
      ],
      "replacesKey": "gestacion",
      "texts": {
        "Saco gestacional": "GESTACION: Saco gestacional intrauterino de {sg_mm} mm, regular, sin saco vitelino ni embrión visibles.",
        "Saco vitelino": "GESTACION: Saco gestacional intrauterino de {sg_mm} mm con saco vitelino, sin embrión visible.",
        "Embrión": "GESTACION: Saco gestacional intrauterino con embrión único, LCN de {lcn} mm y actividad cardíaca de {fcf} lpm. EG {eg}.",
        "Feto": "GESTACION: Feto único intrauterino vivo, LCN de {lcn} mm, FCF de {fcf} lpm. EG {eg}."
      },
      "conclusionMap": {
        "Saco gestacional": "EMBARAZO INTRAUTERINO INCIPIENTE (SACO GESTACIONAL).",
        "Saco vitelino": "EMBARAZO INTRAUTERINO CON SACO VITELINO.",
        "Embrión": "EMBARAZO INTRAUTERINO CON EMBRION VIVO. EG {eg}.",
        "Feto": "EMBARAZO INTRAUTERINO UNICO CON FETO VIVO. EG {eg}."
      }
    },
    {
      "id": "poliq_oi",
      "category": "Ovarios",
      "label": "Ovario poliquístico OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Aumentado de tamaño con múltiples folículos periféricos (>12) y estroma central incrementado.",
      "conclusionText": "MORFOLOGÍA POLIQUÍSTICA EN OVARIO IZQUIERDO."
    },
    {
      "id": "complejo_od",
      "category": "Ovarios",
      "label": "Quiste complejo OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Lesión quística de {les_d} mm con tabiques y/o componente sólido.",
      "conclusionText": "QUISTE COMPLEJO DEL OVARIO DERECHO DE {les_d} MM."
    },
    {
      "id": "complejo_oi",
      "category": "Ovarios",
      "label": "Quiste complejo OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Lesión quística de {les_i} mm con tabiques y/o componente sólido.",
      "conclusionText": "QUISTE COMPLEJO DEL OVARIO IZQUIERDO DE {les_i} MM."
    },
    {
      "id": "salpingitis_d",
      "category": "Anexos",
      "label": "Salpingitis derecha",
      "type": "checkbox",
      "replacesKey": "trompa_d",
      "textActive": "TROMPA DERECHA: Estructura tubular de paredes engrosadas con signo de rueda dentada y contenido ecogénico.",
      "conclusionText": "SIGNOS DE SALPINGITIS DERECHA."
    },
    {
      "id": "salpingitis_i",
      "category": "Anexos",
      "label": "Salpingitis izquierda",
      "type": "checkbox",
      "replacesKey": "trompa_i",
      "textActive": "TROMPA IZQUIERDA: Estructura tubular de paredes engrosadas con signo de rueda dentada y contenido ecogénico.",
      "conclusionText": "SIGNOS DE SALPINGITIS IZQUIERDA."
    },
    {
      "id": "hemo_oi",
      "category": "Ovarios",
      "label": "Quiste hemorrágico OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Quiste de {les_i} mm con ecos internos en patrón reticular, sin flujo interno.",
      "conclusionText": "QUISTE HEMORRAGICO OVARIO IZQUIERDO DE {les_i} MM."
    },
    {
      "id": "endometrioma_od",
      "category": "Ovarios",
      "label": "Endometrioma OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Lesión quística de {les_d} mm con ecos homogéneos de bajo nivel en vidrio esmerilado.",
      "conclusionText": "ENDOMETRIOMA OVARIO DERECHO DE {les_d} MM."
    },
    {
      "id": "dermoide_tv_oi",
      "category": "Ovarios",
      "label": "Quiste dermoide OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Lesión de {les_i} mm con área hiperecogénica, sombra acústica y líneas ecogénicas.",
      "conclusionText": "TERATOMA MADURO OVARIO IZQUIERDO DE {les_i} MM."
    },
    {
      "id": "ll_fsd",
      "category": "Líquido libre",
      "label": "Líquido libre pélvico",
      "type": "select",
      "options": [
        "Sin hallazgo",
        "Ligera cantidad (fondo de saco)",
        "Moderada cantidad",
        "Abundante"
      ],
      "replacesKey": "fondo",
      "texts": {
        "Ligera cantidad (fondo de saco)": "FONDO DE SACO: SE OBSERVA LIGERA CANTIDAD DE LÍQUIDO EN FONDO DE SACO DE DOUGLAS.",
        "Moderada cantidad": "FONDO DE SACO: SE OBSERVA MODERADA CANTIDAD DE LÍQUIDO LIBRE EN CAVIDAD PÉLVICA.",
        "Abundante": "FONDO DE SACO: SE OBSERVA ABUNDANTE LÍQUIDO LIBRE EN CAVIDAD PÉLVICA."
      },
      "conclusionMap": {
        "Ligera cantidad (fondo de saco)": "LIGERA CANTIDAD DE LÍQUIDO EN FONDO DE SACO DE DOUGLAS.",
        "Moderada cantidad": "MODERADA CANTIDAD DE LÍQUIDO LIBRE PÉLVICO.",
        "Abundante": "ABUNDANTE LÍQUIDO LIBRE PÉLVICO."
      }
    },
    {
      "id": "cmp_04_10",
      "category": "Compendio · Pélvica",
      "label": "Descenso uterino",
      "type": "checkbox",
      "replacesKey": "cmp_04_10",
      "textActive": "SE VISUALIZA ÚTERO DESCENDIDO HACIA EL CANAL VAGINAL.",
      "conclusionText": "DESCENSO UTERINO."
    },
    {
      "id": "cmp_04_11",
      "category": "Compendio · Pélvica",
      "label": "Varices",
      "type": "checkbox",
      "replacesKey": "cmp_04_11",
      "textActive": "PRESENCIA DE DILATACIÓN DE AMBOS PLEXOS VENOSOS ÚTERO-OVARICOS.",
      "conclusionText": "VARICES."
    },
    {
      "id": "cmp_13_13",
      "category": "Compendio · Otros",
      "label": "Congestion uterina",
      "type": "checkbox",
      "replacesKey": "cmp_13_13",
      "textActive": "SE OBSERVAN VENAS EXTRA UTERINAS TORTUOSAS Y DILATADOS.",
      "conclusionText": "CONGESTION UTERINA."
    },
    {
      "id": "cmp_13_20",
      "category": "Compendio · Otros",
      "label": "Calcificaciones uterina",
      "type": "checkbox",
      "replacesKey": "cmp_13_20",
      "textActive": "PRESENCIA DE PEQUEÑAS IMÁGENES HIPERECOGÉNICAS CORRESPONDIENTE A CALCIFICACIONES UTERINA.",
      "conclusionText": "CALCIFICACIONES UTERINA."
    },
    {
      "id": "cmp_10_18",
      "category": "Compendio · Partes blandas",
      "label": "Quiste de naboth",
      "type": "checkbox",
      "replacesKey": "cmp_10_18",
      "textActive": "SE EVIDENCIA A NIVEL DEL CÉRVIX, UNA IMAGEN ANECOICA, OVALADA, DE BORDES REGULARES, QUE MIDE {med} CM.",
      "conclusionText": "QUISTE DE NABOTH."
    },
    {
      "id": "rep_cavidad_miomas",
      "category": "Compendio · Pélvica",
      "label": "Cavidad endometrial con compromiso por miomas",
      "type": "checkbox",
      "replacesKey": "rep_cavidad_miomas",
      "textActive": "SE VISUALIZA LA CAVIDAD ENDOMETRIAL CON TORTUOSIDADES OCASIONADAS POR EFECTO DE MASA DE LOS MIOMAS.",
      "conclusionText": "CAVIDAD ENDOMETRIAL CON COMPROMISO POR MIOMAS."
    },
    {
      "id": "rep_lipoleiomioma",
      "category": "Compendio · Pélvica",
      "label": "Lipoleiomioma",
      "type": "checkbox",
      "replacesKey": "rep_lipoleiomioma",
      "textActive": "SE OBSERVA EN EL MIOMETRIO UNA IMAGEN HIPERECOGÉNICA, SÓLIDA, QUE MIDE {med} CM.",
      "conclusionText": "LIPOLEIOMIOMA UTERINO."
    },
    {
      "id": "rep_cervicitis",
      "category": "Compendio · Pélvica",
      "label": "Cervicitis",
      "type": "checkbox",
      "replacesKey": "rep_cervicitis",
      "textActive": "SE OBSERVA PRESENCIA DE LÍQUIDO A NIVEL CERVICAL.",
      "conclusionText": "CERVICITIS."
    },
    {
      "id": "rep_endometritis",
      "category": "Compendio · Pélvica",
      "label": "Endometritis",
      "type": "checkbox",
      "replacesKey": "rep_endometritis",
      "textActive": "SE OBSERVA LÍQUIDO ANECOICO QUE DILATA LA CAVIDAD ENDOMETRIAL.",
      "conclusionText": "ENDOMETRITIS."
    },
    {
      "id": "rep_endometriosis",
      "category": "Compendio · Pélvica",
      "label": "Endometriosis",
      "type": "checkbox",
      "replacesKey": "rep_endometriosis",
      "textActive": "SE OBSERVA PRESENCIA DE TEJIDO ADYACENTE A NIVEL DEL ENDOMETRIO.",
      "conclusionText": "ENDOMETRIOSIS."
    },
    {
      "id": "rep_endometriosis_adenomiosis",
      "category": "Compendio · Pélvica",
      "label": "Endometriosis con focos de adenomiosis",
      "type": "checkbox",
      "replacesKey": "rep_endometriosis_adenomiosis",
      "textActive": "ENDOMETRIO AUMENTADO DE TAMAÑO, CON MÚLTIPLES PEQUEÑAS IMÁGENES ANECOICAS EN SU INTERIOR.",
      "conclusionText": "ENDOMETRIOSIS CON FOCOS DE ADENOMIOSIS."
    },
    {
      "id": "rep_istmocele",
      "category": "Compendio · Pélvica",
      "label": "Istmocele",
      "type": "checkbox",
      "replacesKey": "rep_istmocele",
      "textActive": "A NIVEL DE LA CARA ANTERIOR SE OBSERVA SIGNO DE DISCONTINUIDAD DEL MIOMETRIO.",
      "conclusionText": "ISTMOCELE."
    },
    {
      "id": "rep_diu_posicion",
      "category": "Compendio · Pélvica",
      "label": "DIU en posición correcta",
      "type": "checkbox",
      "replacesKey": "rep_diu_posicion",
      "textActive": "SE OBSERVA DIU CONSERVADO EN EL ENDOMETRIO, EN POSICIÓN CORRECTA, A UNA DISTANCIA DE {med} CM DEL FONDO DEL ÚTERO.",
      "conclusionText": "DIU EN POSICIÓN CORRECTA."
    },
    {
      "id": "rep_bartolino",
      "category": "Compendio · Pélvica",
      "label": "Glándula de Bartolino (lesión)",
      "type": "checkbox",
      "replacesKey": "rep_bartolino",
      "textActive": "A NIVEL DE PARTES BLANDAS DEL LABIO INFERIOR DERECHO DE LA VULVA SE VISUALIZA UNA IMAGEN ECOMIXTA, OVALADA, MÁS ALTA QUE ANCHA, CON LEVE VASCULARIDAD PERIFÉRICA AL DOPPLER, CON CENTRO HIPERECOGÉNICO Y ECOS QUE FLOTAN, QUE MIDE {med} CM.",
      "conclusionText": "LESIÓN ECOMIXTA DE LA GLÁNDULA DE BARTOLINO DERECHA."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "ute",
      "label": "Miomas uterinos",
      "seccion": "utero",
      "pref": "ÚTERO",
      "sust": "MIOMAS",
      "plural": "MIOMAS UTERINOS",
      "tipos": [
        "Mioma intramural",
        "Mioma subseroso",
        "Mioma submucoso",
        "Mioma pediculado"
      ],
      "ubic": "Detalle",
      "lados": [
        "Pared anterior",
        "Pared posterior",
        "Fondo",
        "Lateral derecha",
        "Lateral izquierda"
      ],
      "lat": false,
      "base": "Anteversoflexionado, de forma, tamaño y contornos regulares ({u_l} x {u_ap} x {u_t} mm). Miometrio homogéneo."
    },
    {
      "id": "ovd",
      "label": "Lesiones ovario derecho",
      "seccion": "ovd",
      "pref": "OVARIO DERECHO",
      "sust": "LESIONES",
      "plural": "LESIONES EN OVARIO DERECHO",
      "tipos": [
        "Quiste simple",
        "Quiste hemorrágico",
        "Endometrioma",
        "Quiste dermoide",
        "Quiste complejo",
        "Masa sólida"
      ],
      "ubic": "Ubicación",
      "base": "Tamaño y ecoestructura normales ({od} mm), con folículos de aspecto fisiológico.",
      "fam": "ovario",
      "famPlural": "LESIONES OVÁRICAS",
      "kinds": [
        [
          "^Quiste",
          "QUISTES OVÁRICOS"
        ]
      ]
    },
    {
      "id": "ovi",
      "label": "Lesiones ovario izquierdo",
      "seccion": "ovi",
      "pref": "OVARIO IZQUIERDO",
      "sust": "LESIONES",
      "plural": "LESIONES EN OVARIO IZQUIERDO",
      "tipos": [
        "Quiste simple",
        "Quiste hemorrágico",
        "Endometrioma",
        "Quiste dermoide",
        "Quiste complejo",
        "Masa sólida"
      ],
      "ubic": "Ubicación",
      "base": "Tamaño y ecoestructura normales ({oi} mm), con folículos de aspecto fisiológico.",
      "fam": "ovario",
      "famPlural": "LESIONES OVÁRICAS",
      "kinds": [
        [
          "^Quiste",
          "QUISTES OVÁRICOS"
        ]
      ]
    },
    {
      "id": "cer",
      "label": "Lesiones cervicales",
      "seccion": "cuello",
      "pref": "CÉRVIX",
      "sust": "LESIONES",
      "plural": "LESIONES CERVICALES",
      "tipos": [
        "Quiste de Naboth",
        "Pólipo endocervical"
      ],
      "ubic": "Ubicación",
      "base": "De morfología y ecoestructura normales."
    }
  ],
  "combos": [
    {
      "n": "LL FSD + mioma",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "mioma": true
      }
    },
    {
      "n": "LL FSD + Naboth",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "naboth": true
      }
    },
    {
      "n": "LL FSD + poliquístico bilateral",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "poliq": true,
        "poliq_oi": true
      }
    },
    {
      "n": "LL FSD + quiste complejo OD",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "complejo_od": true
      }
    },
    {
      "n": "LL FSD + quiste complejo OI",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "complejo_oi": true
      }
    },
    {
      "n": "LL FSD + quiste simple OD",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "quiste_od": true
      }
    },
    {
      "n": "LL FSD + quiste simple OI",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "quiste_oi": true
      }
    },
    {
      "n": "LL FSD + salpingitis derecha",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "salpingitis_d": true
      }
    },
    {
      "n": "LL FSD + salpingitis izquierda",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "salpingitis_i": true
      }
    },
    {
      "n": "Mioma + quiste simple OD",
      "sel": {
        "mioma": true,
        "quiste_od": true
      }
    },
    {
      "n": "Mioma + quiste simple OI",
      "sel": {
        "mioma": true,
        "quiste_oi": true
      }
    },
    {
      "n": "Mioma + Naboth",
      "sel": {
        "mioma": true,
        "naboth": true
      }
    },
    {
      "n": "Poliquístico bilateral",
      "sel": {
        "poliq": true,
        "poliq_oi": true
      }
    }
  ],
  "revision": 2,
  "corregidos": [
    "poliq",
    "quiste_od",
    "quiste_oi",
    "poliq_oi",
    "complejo_od",
    "complejo_oi"
  ]
});
