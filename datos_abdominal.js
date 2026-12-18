/* Estudio: Sonografía Abdominal. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "abdominal",
  "title": "Sonografía Abdominal",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA ABDOMINAL",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR CONVEXO, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE.",
    "higado": "HIGADO: De forma, tamaño y contornos regulares. Parénquima homogéneo con ecogenicidad conservada, sin evidencia de lesiones focales sólidas ni quísticas.",
    "vesicula": "VESICULA Y VIAS BILIARES: Vesícula biliar distendida, de paredes finas y regulares (menor de 3 mm), libre de imágenes calculosas o barro biliar en su interior. Vía biliar intra y extrahepática de calibre normal (colédoco menor de 6 mm).",
    "pancreas": "PANCREAS: Visualizado en cabeza, cuerpo y cola, de morfología y ecoestructura homogénea habitual. Conducto pancreático principal no dilatado.",
    "bazo": "BAZO: De situación habitual, contornos lisos y parénquima homogéneo, con diámetro longitudinal conservado (menor de 120 mm).",
    "rinon_der": "RIÑON DERECHO: Ortotópico, de forma, tamaño y relación corticomedular conservada, sin evidencia de litiasis ni hidronefrosis.",
    "rinon_izq": "RIÑON IZQUIERDO: Ortotópico, de forma, tamaño y relación corticomedular conservada, sin evidencia de litiasis ni hidronefrosis.",
    "retroperitoneo": "RETROPERITONEO Y CAVIDAD: Grandes vasos retroperitoneales de trayecto y calibre normal. Ausencia de líquido libre intraabdominal.",
    "vejiga": "VEJIGA: Replecionada, de paredes finas y contenido anecoico, sin litiasis ni masas.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO ULTRASONOGRAFICO ABDOMINAL DENTRO DE LIMITES NORMALES.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "higado_mm",
      "label": "Hígado LHD (mm)",
      "default": "155"
    },
    {
      "id": "lito_ves_mm",
      "label": "Cálculo Ves. (mm)",
      "default": "8"
    },
    {
      "id": "pared_ves_mm",
      "label": "Pared Ves. (mm)",
      "default": "5"
    },
    {
      "id": "polipo_ves_mm",
      "label": "Pólipo Ves. (mm)",
      "default": "4"
    },
    {
      "id": "coledoco_mm",
      "label": "Colédoco (mm)",
      "default": "9"
    },
    {
      "id": "bazo_mm",
      "label": "Bazo Long. (mm)",
      "default": "135"
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": "20"
    },
    {
      "id": "porta_mm",
      "label": "Vena porta (mm)",
      "default": "15"
    },
    {
      "id": "ao_mm",
      "label": "Aorta (mm)",
      "default": "32"
    },
    {
      "id": "ganglio_mm",
      "label": "Ganglio (mm)",
      "default": "18"
    },
    {
      "id": "wirsung",
      "label": "Wirsung (mm)",
      "default": "4"
    },
    {
      "id": "lit_d",
      "label": "Lito RD (mm)",
      "default": "8"
    },
    {
      "id": "lit_i",
      "label": "Lito RI (mm)",
      "default": "8"
    },
    {
      "id": "q_d",
      "label": "Quiste RD (mm)",
      "default": "20"
    },
    {
      "id": "q_i",
      "label": "Quiste RI (mm)",
      "default": "20"
    },
    {
      "id": "resid_ml",
      "label": "Residuo (mL)",
      "default": "80"
    },
    {
      "id": "ves_lit",
      "label": "Lito vesical (mm)",
      "default": "10"
    },
    {
      "id": "pared_v",
      "label": "Pared vejiga (mm)",
      "default": "6"
    },
    {
      "id": "masa_v",
      "label": "Masa vesical (mm)",
      "default": "20"
    },
    {
      "id": "les_rd",
      "label": "Lesión RD (mm)",
      "default": "20"
    },
    {
      "id": "les_ri",
      "label": "Lesión RI (mm)",
      "default": "20"
    },
    {
      "id": "med",
      "label": "Medida de la lesión (cm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "esteatosis",
      "category": "Hígado",
      "label": "Esteatosis Hepática",
      "type": "select",
      "options": [
        "Sin Esteatosis",
        "Grado I (Leve)",
        "Grado II (Moderada)",
        "Grado III (Severa)"
      ],
      "replacesKey": "higado",
      "texts": {
        "Grado I (Leve)": "HIGADO: De tamaño y contornos conservados. Presenta incremento difuso leve de la ecogenicidad de su parénquima con adecuada visualización del diafragma y de las paredes de los vasos intrahepáticos. Sin lesiones focales.",
        "Grado II (Moderada)": "HIGADO: Incremento difuso moderado de la ecogenicidad parenquimatosa que produce discreta atenuación posterior del haz ultrasónico y disminución parcial en la definición de las paredes portales.",
        "Grado III (Severa)": "HIGADO: Marcado aumento difuso de la ecogenicidad parenquimatosa con severa atenuación posterior de la onda sonora que impide la adecuada valoración del diafragma y vasos hepáticos profundos."
      },
      "conclusionMap": {
        "Grado I (Leve)": "ESTEATOSIS HEPÁTICA DIFUSA GRADO I (LEVE).",
        "Grado II (Moderada)": "ESTEATOSIS HEPÁTICA DIFUSA GRADO II (MODERADA).",
        "Grado III (Severa)": "ESTEATOSIS HEPÁTICA DIFUSA GRADO III (SEVERA)."
      }
    },
    {
      "id": "hepatomegalia",
      "category": "Hígado",
      "label": "Hepatomegalia",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: Aumentado de tamaño de forma difusa, alcanzando un diámetro longitudinal en línea medioclavicular derecha de {higado_mm} mm, de contornos regulares y ecogenicidad conservada, sin lesiones focales.",
      "conclusionText": "HEPATOMEGALIA DIFUSA."
    },
    {
      "id": "colelitiasis",
      "category": "Vesícula y Vías Biliares",
      "label": "Colelitiasis (Cálculo Vesicular)",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Vesícula biliar distendida, de paredes finas, observándose en su lumen imagen ecogénica móvil de {lito_ves_mm} mm que proyecta clara sombra acústica posterior. Vía biliar intra y extrahepática de calibre normal.",
      "conclusionText": "COLELITIASIS."
    },
    {
      "id": "colecistitis_aguda",
      "category": "Vesícula y Vías Biliares",
      "label": "Colecistitis Aguda Litiásica",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Vesícula biliar hidrópica con engrosamiento difuso y estratificado de su pared que alcanza {pared_ves_mm} mm, asociada a cálculo impactado en cuello vesicular de {lito_ves_mm} mm con sombra acústica posterior y discreto líquido laminar perivesicular. Signo de Murphy ecográfico positivo durante la exploración.",
      "conclusionText": "SIGNOS SONOGRAFICOS DE COLECISTITIS AGUDA LITIASICA."
    },
    {
      "id": "polipo_vesicular",
      "category": "Vesícula y Vías Biliares",
      "label": "Pólipo Vesicular",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Vesícula biliar de paredes finas. Adherida a su pared se identifica pequeña imagen ecogénica sésil fija de {polipo_ves_mm} mm, sin sombra acústica posterior ni movilidad con los cambios de decúbito. Vías biliares no dilatadas.",
      "conclusionText": "POLIPO VESICULAR."
    },
    {
      "id": "barro_biliar",
      "category": "Vesícula y Vías Biliares",
      "label": "Barro Biliar",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Vesícula biliar de paredes finas con presencia de material ecogénico fino declive en su interior, móvil, sin sombra acústica posterior, compatible con barro biliar. Vía biliar de calibre normal.",
      "conclusionText": "BARRO BILIAR."
    },
    {
      "id": "dilatacion_via_biliar",
      "category": "Vesícula y Vías Biliares",
      "label": "Dilatación de Vía Biliar",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Prominencia de las vías biliares intrahepáticas con dilatación del conducto colédoco que alcanza un calibre máximo de {coledoco_mm} mm.",
      "conclusionText": "DILATACION DE VIAS BILIARES INTRA Y EXTRAHEPATICAS."
    },
    {
      "id": "esplenomegalia",
      "category": "Bazo y Cavidad",
      "label": "Esplenomegalia",
      "type": "checkbox",
      "replacesKey": "bazo",
      "textActive": "BAZO: Aumentado de tamaño, con un diámetro longitudinal de {bazo_mm} mm, manteniendo contornos regulares y parénquima de ecoestructura homogénea.",
      "conclusionText": "ESPLENOMEGALIA HOMOGENEA."
    },
    {
      "id": "liquido_libre_abd",
      "category": "Bazo y Cavidad",
      "label": "Líquido Libre Intraabdominal",
      "type": "checkbox",
      "replacesKey": "retroperitoneo",
      "textActive": "RETROPERITONEO Y CAVIDAD: Grandes vasos retroperitoneales de calibre normal. Se evidencia presencia de líquido libre anecoico en espacios hepatorrenal (Morrison), esplenorrenal y correderas parietocólicas.",
      "conclusionText": "LIQUIDO LIBRE INTRAPERITONEAL (ASCITIS)."
    },
    {
      "id": "hemangioma",
      "category": "Hígado",
      "label": "Hemangioma hepático",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: De tamaño y contornos conservados. Lesión focal hiperecogénica, homogénea, bien delimitada, de {les_mm} mm, con refuerzo acústico posterior.",
      "conclusionText": "LESION HEPATICA FOCAL DE {les_mm} MM COMPATIBLE CON HEMANGIOMA."
    },
    {
      "id": "quiste_hep",
      "category": "Hígado",
      "label": "Quiste hepático simple",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: Imagen anecoica, redonda, de paredes finas y refuerzo posterior, de {les_mm} mm. Resto del parénquima homogéneo.",
      "conclusionText": "QUISTE HEPATICO SIMPLE DE {les_mm} MM."
    },
    {
      "id": "lesion_hep",
      "category": "Hígado",
      "label": "Lesión focal sólida",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: Lesión focal sólida de {les_mm} mm, de ecogenicidad heterogénea y bordes parcialmente definidos.",
      "conclusionText": "LESION HEPATICA FOCAL SOLIDA DE {les_mm} MM. SE SUGIERE ESTUDIO CONTRASTADO (TC/RM)."
    },
    {
      "id": "cirrosis",
      "category": "Hígado",
      "label": "Hepatopatía crónica / cirrosis",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: De contornos nodulares, ecogenicidad heterogénea y gruesa, con segmento caudado prominente y atrofia del lóbulo derecho.",
      "conclusionText": "HEPATOPATIA CRONICA CON SIGNOS DE CIRROSIS."
    },
    {
      "id": "granuloma",
      "category": "Hígado",
      "label": "Calcificaciones / granulomas",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: De tamaño y contornos conservados, con focos hiperecogénicos puntiformes con sombra acústica, de aspecto calcificado.",
      "conclusionText": "CALCIFICACIONES HEPATICAS (GRANULOMAS RESIDUALES)."
    },
    {
      "id": "hta_portal",
      "category": "Hígado",
      "label": "Hipertensión portal",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: Contornos irregulares. Vena porta dilatada de {porta_mm} mm, con circulación colateral.",
      "conclusionText": "SIGNOS ECOGRAFICOS DE HIPERTENSION PORTAL."
    },
    {
      "id": "colecistectomia",
      "category": "Vesícula",
      "label": "Colecistectomía (ausencia)",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Vesícula biliar no visualizada (antecedente de colecistectomía). Colédoco de {coledoco_mm} mm.",
      "conclusionText": "ESTADO POSTCOLECISTECTOMÍA."
    },
    {
      "id": "escleroatrofica",
      "category": "Vesícula",
      "label": "Vesícula escleroatrófica",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Vesícula contraída, de paredes engrosadas y esclerosas, con sombra acústica posterior.",
      "conclusionText": "VESICULA ESCLEROATROFICA."
    },
    {
      "id": "pancreatitis",
      "category": "Páncreas",
      "label": "Pancreatitis aguda",
      "type": "checkbox",
      "replacesKey": "pancreas",
      "textActive": "PANCREAS: Aumentado de tamaño, hipoecoico, de contornos mal definidos, con edema peripancreático.",
      "conclusionText": "SIGNOS ECOGRAFICOS DE PANCREATITIS AGUDA. CORRELACIONAR CON AMILASA/LIPASA."
    },
    {
      "id": "quiste_panc",
      "category": "Páncreas",
      "label": "Quiste pancreático",
      "type": "checkbox",
      "replacesKey": "pancreas",
      "textActive": "PANCREAS: Lesión quística anecoica de {les_mm} mm, de paredes finas, sin componente sólido.",
      "conclusionText": "QUISTE PANCREATICO DE {les_mm} MM."
    },
    {
      "id": "panc_gas",
      "category": "Páncreas",
      "label": "No visualizado (gas)",
      "type": "checkbox",
      "replacesKey": "pancreas",
      "textActive": "PANCREAS: Pobremente valorable por interposición de gas intestinal.",
      "conclusionText": "PANCREAS NO VALORABLE POR GAS."
    },
    {
      "id": "quiste_bazo",
      "category": "Bazo",
      "label": "Quiste esplénico",
      "type": "checkbox",
      "replacesKey": "bazo",
      "textActive": "BAZO: De tamaño normal, con imagen anecoica de paredes finas de {les_mm} mm.",
      "conclusionText": "QUISTE ESPLENICO DE {les_mm} MM."
    },
    {
      "id": "aneurisma",
      "category": "Retroperitoneo",
      "label": "Aneurisma de aorta abdominal",
      "type": "checkbox",
      "replacesKey": "retroperitoneo",
      "textActive": "RETROPERITONEO: Aorta abdominal dilatada de forma fusiforme, con diámetro máximo de {ao_mm} mm.",
      "conclusionText": "ANEURISMA DE AORTA ABDOMINAL DE {ao_mm} MM."
    },
    {
      "id": "adenop_retro",
      "category": "Retroperitoneo",
      "label": "Adenopatías retroperitoneales",
      "type": "checkbox",
      "replacesKey": "retroperitoneo",
      "textActive": "RETROPERITONEO: Ganglios hipoecoicos de hasta {ganglio_mm} mm en región periaórtica/interaortocava.",
      "conclusionText": "ADENOPATIAS RETROPERITONEALES DE HASTA {ganglio_mm} MM."
    },
    {
      "id": "est_focal",
      "category": "Hígado",
      "label": "Esteatosis focal / áreas de ahorro",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: Parénquima con aumento de ecogenicidad difusa y área focal hipoecoica de {les_mm} mm sin efecto de masa (área de ahorro).",
      "conclusionText": "ESTEATOSIS CON AREA DE AHORRO FOCAL."
    },
    {
      "id": "colesterolosis",
      "category": "Vesícula",
      "label": "Pólipos múltiples / colesterolosis",
      "type": "checkbox",
      "replacesKey": "vesicula",
      "textActive": "VESICULA Y VIAS BILIARES: Múltiples imágenes ecogénicas milimétricas adheridas a la pared, sin sombra acústica.",
      "conclusionText": "POLIPOS VESICULARES MULTIPLES (COLESTEROLOSIS)."
    },
    {
      "id": "wirsung_d",
      "category": "Páncreas",
      "label": "Dilatación del Wirsung",
      "type": "checkbox",
      "replacesKey": "pancreas",
      "textActive": "PANCREAS: Conducto pancreático principal dilatado ({wirsung} mm).",
      "conclusionText": "DILATACION DEL CONDUCTO PANCREATICO PRINCIPAL ({wirsung} MM)."
    },
    {
      "id": "hepatitis",
      "category": "Hígado",
      "label": "Patrón de hepatitis aguda",
      "type": "checkbox",
      "replacesKey": "higado",
      "textActive": "HIGADO: Aumentado de tamaño, con parénquima hipoecoico y paredes portales hiperecogénicas (cielo estrellado).",
      "conclusionText": "PATRON ECOGRAFICO DE HEPATITIS AGUDA. CORRELACIONAR CON LABORATORIO."
    },
    {
      "id": "litiasis_d",
      "category": "Riñón D",
      "label": "Litiasis renal",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Ortotópico, de tamaño conservado. Imagen hiperecogénica con sombra acústica posterior de {lit_d} mm, sin dilatación del sistema colector.",
      "conclusionText": "LITIASIS RENAL DERECHA DE {lit_d} MM."
    },
    {
      "id": "quiste_rd",
      "category": "Riñón D",
      "label": "Quiste renal simple",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Ortotópico. Imagen anecoica de paredes finas con refuerzo posterior de {q_d} mm.",
      "conclusionText": "QUISTE RENAL SIMPLE DERECHO DE {q_d} MM."
    },
    {
      "id": "dilat_d",
      "category": "Riñón D",
      "label": "Dilatación pielocalicial",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Ortotópico, con dilatación del sistema pielocalicial.",
      "conclusionText": "DILATACIÓN PIELOCALICIAL DERECHA."
    },
    {
      "id": "litiasis_i",
      "category": "Riñón I",
      "label": "Litiasis renal",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Ortotópico, de tamaño conservado. Imagen hiperecogénica con sombra acústica posterior de {lit_i} mm, sin dilatación del sistema colector.",
      "conclusionText": "LITIASIS RENAL IZQUIERDA DE {lit_i} MM."
    },
    {
      "id": "quiste_ri",
      "category": "Riñón I",
      "label": "Quiste renal simple",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Ortotópico. Imagen anecoica de paredes finas con refuerzo posterior de {q_i} mm.",
      "conclusionText": "QUISTE RENAL SIMPLE IZQUIERDO DE {q_i} MM."
    },
    {
      "id": "dilat_i",
      "category": "Riñón I",
      "label": "Dilatación pielocalicial",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Ortotópico, con dilatación del sistema pielocalicial.",
      "conclusionText": "DILATACIÓN PIELOCALICIAL IZQUIERDA."
    },
    {
      "id": "apendicitis",
      "category": "Hallazgos",
      "label": "Apendicitis (signos)",
      "type": "checkbox",
      "replacesKey": "apendice",
      "textActive": "FOSA ILIACA DERECHA: Estructura tubular ciega no compresible, de {les_mm} mm de diámetro, con grasa periapendicular hiperecogénica y dolor a la compresión.",
      "conclusionText": "SIGNOS ECOGRAFICOS DE APENDICITIS AGUDA."
    },
    {
      "id": "cistitis_ab",
      "category": "Vejiga",
      "label": "Cistitis",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Pared engrosada con contenido ecogénico en suspensión.",
      "conclusionText": "SIGNOS DE CISTITIS."
    },
    {
      "id": "esteatosis_g",
      "category": "Hígado",
      "label": "Esteatosis por grado",
      "type": "select",
      "options": [
        "Sin hallazgo",
        "Grado I",
        "Grado II",
        "Grado III"
      ],
      "replacesKey": "higado",
      "texts": {
        "Grado I": "HIGADO: De tamaño normal, con aumento leve de la ecogenicidad, con visualización conservada de la vasculatura portal y del diafragma.",
        "Grado II": "HIGADO: Aumento moderado de la ecogenicidad con visualización disminuida de la vasculatura portal y del diafragma.",
        "Grado III": "HIGADO: Aumento marcado de la ecogenicidad con atenuación posterior y mala visualización de vasos y diafragma."
      },
      "conclusionMap": {
        "Grado I": "ESTEATOSIS HEPÁTICA GRADO I.",
        "Grado II": "ESTEATOSIS HEPÁTICA GRADO II.",
        "Grado III": "ESTEATOSIS HEPÁTICA GRADO III."
      }
    },
    {
      "id": "atrofia_rd",
      "category": "Riñón RD",
      "label": "Nefropatía crónica / atrofia",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: De tamaño reducido, con parénquima adelgazado e hiperecogénico y pérdida de la diferenciación corticomedular.",
      "conclusionText": "SIGNOS DE NEFROPATIA CRONICA EN RIÑON DERECHO."
    },
    {
      "id": "masa_rd",
      "category": "Riñón RD",
      "label": "Masa sólida",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Lesión sólida de {les_rd} mm, de ecogenicidad heterogénea, que deforma el contorno renal.",
      "conclusionText": "MASA RENAL SOLIDA DERECHO DE {les_rd} MM. SE SUGIERE TC/RM."
    },
    {
      "id": "aml_rd",
      "category": "Riñón RD",
      "label": "Angiomiolipoma",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Lesión hiperecogénica homogénea de {les_rd} mm, bien delimitada, en el parénquima renal.",
      "conclusionText": "LESION HIPERECOGENICA COMPATIBLE CON ANGIOMIOLIPOMA DERECHO DE {les_rd} MM."
    },
    {
      "id": "pielo_rd",
      "category": "Riñón RD",
      "label": "Pielonefritis (signos)",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Aumentado de tamaño con pérdida de la diferenciación corticomedular y engrosamiento de la pared pielocalicial.",
      "conclusionText": "SIGNOS DE PIELONEFRITIS DERECHO. CORRELACIONAR CLINICAMENTE."
    },
    {
      "id": "nefrocal_rd",
      "category": "Riñón RD",
      "label": "Nefrocalcinosis",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: Pirámides renales hiperecogénicas de forma difusa, sin dilatación del sistema colector.",
      "conclusionText": "NEFROCALCINOSIS DERECHO."
    },
    {
      "id": "lit_vej",
      "category": "Vejiga",
      "label": "Litiasis vesical",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Imagen hiperecogénica móvil con sombra acústica de {ves_lit} mm.",
      "conclusionText": "LITIASIS VESICAL DE {ves_lit} MM."
    },
    {
      "id": "masa_vej",
      "category": "Vejiga",
      "label": "Masa vesical",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Lesión sólida polipoide de {masa_v} mm adherida a la pared, sin movilidad con los cambios de posición.",
      "conclusionText": "LESION VESICAL DE {masa_v} MM. SE SUGIERE CISTOSCOPIA."
    },
    {
      "id": "residuo",
      "category": "Vejiga",
      "label": "Residuo postmiccional",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Residuo postmiccional de {resid_ml} mL.",
      "conclusionText": "RESIDUO POSTMICCIONAL DE {resid_ml} ML."
    },
    {
      "id": "divert",
      "category": "Vejiga",
      "label": "Divertículo vesical",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Evaginación sacular de la pared, comunicada con la luz vesical.",
      "conclusionText": "DIVERTICULO VESICAL."
    },
    {
      "id": "agenesia_rd",
      "category": "Riñón D",
      "label": "Riñón derecho ausente",
      "type": "checkbox",
      "replacesKey": "rinon_der",
      "textActive": "RIÑON DERECHO: No visualizado en fosa renal ni en localización ectópica (ausencia/agenesia o nefrectomía).",
      "conclusionText": "AUSENCIA DE RIÑON DERECHO."
    },
    {
      "id": "ureterocele",
      "category": "Vejiga",
      "label": "Ureterocele",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Estructura quística intravesical de pared fina en el trígono, en relación con el meato ureteral.",
      "conclusionText": "URETEROCELE."
    },
    {
      "id": "coagulo",
      "category": "Vejiga",
      "label": "Coágulos / sedimento",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Contenido con material ecogénico en suspensión y coágulos móviles.",
      "conclusionText": "CONTENIDO VESICAL ECOGENICO (SEDIMENTO/COAGULOS)."
    },
    {
      "id": "atrofia_ri",
      "category": "Riñón RI",
      "label": "Nefropatía crónica / atrofia",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: De tamaño reducido, con parénquima adelgazado e hiperecogénico y pérdida de la diferenciación corticomedular.",
      "conclusionText": "SIGNOS DE NEFROPATIA CRONICA EN RIÑON IZQUIERDO."
    },
    {
      "id": "masa_ri",
      "category": "Riñón RI",
      "label": "Masa sólida",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Lesión sólida de {les_ri} mm, de ecogenicidad heterogénea, que deforma el contorno renal.",
      "conclusionText": "MASA RENAL SOLIDA IZQUIERDO DE {les_ri} MM. SE SUGIERE TC/RM."
    },
    {
      "id": "aml_ri",
      "category": "Riñón RI",
      "label": "Angiomiolipoma",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Lesión hiperecogénica homogénea de {les_ri} mm, bien delimitada, en el parénquima renal.",
      "conclusionText": "LESION HIPERECOGENICA COMPATIBLE CON ANGIOMIOLIPOMA IZQUIERDO DE {les_ri} MM."
    },
    {
      "id": "pielo_ri",
      "category": "Riñón RI",
      "label": "Pielonefritis (signos)",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Aumentado de tamaño con pérdida de la diferenciación corticomedular y engrosamiento de la pared pielocalicial.",
      "conclusionText": "SIGNOS DE PIELONEFRITIS IZQUIERDO. CORRELACIONAR CLINICAMENTE."
    },
    {
      "id": "nefrocal_ri",
      "category": "Riñón RI",
      "label": "Nefrocalcinosis",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: Pirámides renales hiperecogénicas de forma difusa, sin dilatación del sistema colector.",
      "conclusionText": "NEFROCALCINOSIS IZQUIERDO."
    },
    {
      "id": "agenesia_ri",
      "category": "Riñón I",
      "label": "Riñón izquierdo ausente",
      "type": "checkbox",
      "replacesKey": "rinon_izq",
      "textActive": "RIÑON IZQUIERDO: No visualizado en fosa renal ni en localización ectópica (ausencia/agenesia o nefrectomía).",
      "conclusionText": "AUSENCIA DE RIÑON IZQUIERDO."
    },
    {
      "id": "cmp_02_2",
      "category": "Compendio · Abdomen",
      "label": "Angioma atípico vs fibrosis",
      "type": "checkbox",
      "replacesKey": "cmp_02_2",
      "textActive": "HÍGADO HETEROGÉNEO, DIFUSO, DE ASPECTO FIBRÓTICO, VISUALIZÁNDOSE EN LÓBULO HEPÁTICO IZQUIERDO, UNA IMAGEN HIPERECOGÉNICA, REDONDEADA, DE BORDES MAL DEFINIDOS, SIN RESPUESTA ADL DOPPLER, QUE MIDE {med} CM.",
      "conclusionText": "ANGIOMA ATÍPICO VS FIBROSIS."
    },
    {
      "id": "cmp_02_3",
      "category": "Compendio · Abdomen",
      "label": "Constipación",
      "type": "checkbox",
      "replacesKey": "cmp_02_3",
      "textActive": "SE OBSERVO ASAS INTESTINALES CON ABUNDANTE MATERIAL ECOGÉNICO EN SU INTERIOR.",
      "conclusionText": "CONSTIPACIÓN."
    },
    {
      "id": "cmp_02_4",
      "category": "Compendio · Abdomen",
      "label": "Asas intestinales dilatadas con hiperemia mural, considerar cambios inflamatorios",
      "type": "checkbox",
      "replacesKey": "cmp_02_4",
      "textActive": "SE VISUALIZA ASAS INTESTINALES DILATADAS CON AUMENTO MURAL DE LA VASCULARIZACIÓN A LA IMPLEMENTACIÓN DEL DOPPLER COLOR.",
      "conclusionText": "ASAS INTESTINALES DILATADAS CON HIPEREMIA MURAL, CONSIDERAR CAMBIOS INFLAMATORIOS."
    },
    {
      "id": "cmp_02_5",
      "category": "Compendio · Abdomen",
      "label": "Vesícula hidrópica",
      "type": "checkbox",
      "replacesKey": "cmp_02_5",
      "textActive": "VESÍCULA HIDRÓPICA: AUMENTADO DE TAMAÑO, CON UNA MEDIDA EN SU EJE LARGO DE {med} CM, DE BORDES REGULARES, SIN LITOS EN SU INTERIOR.",
      "conclusionText": "VESÍCULA HIDRÓPICA."
    },
    {
      "id": "cmp_02_8",
      "category": "Compendio · Abdomen",
      "label": "Hígado de aspecto tumoral",
      "type": "checkbox",
      "replacesKey": "cmp_02_8",
      "textActive": "HÍGADO DE ASPECTO TUMORAL: HETEROGÉNEO, CON MULTIPLES IMÁGENES OVALADAS, DE BORDES IRREGULARES Y LOBULADOS.",
      "conclusionText": "HÍGADO DE ASPECTO TUMORAL."
    },
    {
      "id": "cmp_02_12",
      "category": "Compendio · Abdomen",
      "label": "Inguino-escrotal derecha",
      "type": "checkbox",
      "replacesKey": "cmp_02_12",
      "textActive": "SE OBSERVA PRESENCIA DE ASAS INTESTINALES CON PERISTALTISMO, A TRAVÉS DEL CANAL INGUINAL HACIA REGIÓN ESCROTAL DERECHA.",
      "conclusionText": "INGUINO-ESCROTAL DERECHA."
    },
    {
      "id": "cmp_02_13",
      "category": "Compendio · Abdomen",
      "label": "Lipomatosis pancreatica",
      "type": "checkbox",
      "replacesKey": "cmp_02_13",
      "textActive": "LIPOMATOSIS PANCREATICA: AUMENTO DE LA ECOGENICIDAD.",
      "conclusionText": "LIPOMATOSIS PANCREATICA."
    },
    {
      "id": "cmp_02_16",
      "category": "Compendio · Abdomen",
      "label": "Triada de WES",
      "type": "checkbox",
      "replacesKey": "cmp_02_16",
      "textActive": "VESÍCULA BILIAR: SE OBSERVA TRIADA PARED, ECO, SOMBRA.",
      "conclusionText": "TRIADA DE WES."
    },
    {
      "id": "cmp_03_1",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Hidronefrosis",
      "type": "checkbox",
      "replacesKey": "cmp_03_1",
      "textActive": "HIDRONEFROSIS: CON LA RELACIÓN CORTEZA/MEDULAR SENO RENAL SE OBSERVA CON ALTERACIÓN, EXISTE EVIDENCIA DE DILATACIÓN PIELO-CALICIAL, OBSERVANDO DILATACIÓN A EXPENSAS DE LÍQUIDO.",
      "conclusionText": "HIDRONEFROSIS."
    },
    {
      "id": "cmp_03_2",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Descenso vesical",
      "type": "checkbox",
      "replacesKey": "cmp_03_2",
      "textActive": "VEJIGA URINARIA SE OBSERVA DESCENDIDA DE SU POSICIÓN HABITUAL.",
      "conclusionText": "DESCENSO VESICAL."
    },
    {
      "id": "cmp_03_6",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Cistocele",
      "type": "checkbox",
      "replacesKey": "cmp_03_6",
      "textActive": "SE VISUALIZA VEJIGA DESCENDIDA HACIA LA CAVIDAD VAGINAL.",
      "conclusionText": "CISTOCELE."
    },
    {
      "id": "cmp_03_11",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Protrusión prostática intravesical",
      "type": "checkbox",
      "replacesKey": "cmp_03_11",
      "textActive": "SE VISUALIZA PROTRUSIÓN DE LA GLÁNDULA PROSTÁTICA HACIA LA LUZ VESICAL, VISIBLE EN PLANO SAGITAL, CON UNA EXTENSIÓN DE APROXIMADAMENTE {med} CM, BIEN DEFINIDA DE LA BASE PROSTÁTICA HACIA LA VEJIGA.",
      "conclusionText": "PROTRUSIÓN PROSTÁTICA INTRAVESICAL."
    },
    {
      "id": "cmp_03_12",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Se recomienda realizar examen de orina",
      "type": "checkbox",
      "replacesKey": "cmp_03_12",
      "textActive": "VEJIGA URINARIA CON PRESENCIA DE PARTICULADAS.",
      "conclusionText": "SE RECOMIENDA REALIZAR EXAMEN DE ORINA."
    },
    {
      "id": "cmp_03_14",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Prolapso vesical",
      "type": "checkbox",
      "replacesKey": "cmp_03_14",
      "textActive": "SE VISUALIZA VEJIGA URINARIA DESCENDIDA HACIA EL CANAL VAGINAL.",
      "conclusionText": "PROLAPSO VESICAL."
    },
    {
      "id": "cmp_03_16",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Hidroureteronefrosis renal izquierda",
      "type": "checkbox",
      "replacesKey": "cmp_03_16",
      "textActive": "HIDROURETERONEFROSIS RENAL IZQUIERDA: CON PÉRDIDA DE LA RELACIÓN CORTICO MEDULAR Y DEL SENO RENAL ADECUADO, SIN IMÁGENES DE NEFROLITIASIS, CON DILATACIÓN SEVERA DE LOS CÁLICES MAYORES Y MENORES Y URETER PROXIMAL CON UNA MEDIDA APROXIMADAMENTE DE {med} CM.",
      "conclusionText": "HIDROURETERONEFROSIS RENAL IZQUIERDA."
    },
    {
      "id": "cmp_03_18",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Proyección prostática vesical",
      "type": "checkbox",
      "replacesKey": "cmp_03_18",
      "textActive": "SE VISUALIZA IMAGEN ISOECOGÉNICA, QUE PROTRUYE HACIA LA VEJIGA URINARIA, QUE MIDE {med} CM, AVASCULAR AL DOPPLER COLOR.",
      "conclusionText": "PROYECCIÓN PROSTÁTICA VESICAL."
    },
    {
      "id": "cmp_03_19",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Globo vesical",
      "type": "checkbox",
      "replacesKey": "cmp_03_19",
      "textActive": "SE VISUALIZA LA VEJIGA URINARIA, ANECOICA, DISTENDIDA, PAREDES FINAS, CON ABUNDANTE ORINA EN SU INTERIOR.",
      "conclusionText": "GLOBO VESICAL."
    },
    {
      "id": "cmp_03_21",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Sedimento en la vejiga urinaria",
      "type": "checkbox",
      "replacesKey": "cmp_03_21",
      "textActive": "SE VISUALIZA PRESENCIA DE MULTIPLES IMÁGENES ECOGÉNICAS.",
      "conclusionText": "SEDIMENTO EN LA VEJIGA URINARIA."
    },
    {
      "id": "cmp_03_23",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Cambios parenquimatosos",
      "type": "checkbox",
      "replacesKey": "cmp_03_23",
      "textActive": "CAMBIOS PARENQUIMATOSOS: CON AUMENTO DE LA ECOGENICIDAD, CON RELACIÓN CORTICO MEDULAR Y DEL SENO RENAL AUMENTADA.",
      "conclusionText": "CAMBIOS PARENQUIMATOSOS."
    },
    {
      "id": "cmp_03_24",
      "category": "Compendio · Renal y vías urinarias",
      "label": "Dren nefrostoma percutánea",
      "type": "checkbox",
      "replacesKey": "cmp_03_24",
      "textActive": "SE OBSERVA IMAGEN HIPERECOGÉNICA, LINEAL, QUE SE ASOCIA A UN CATÉTER NEFROSTOMIA PERCUTÁNEA.",
      "conclusionText": "DREN NEFROSTOMA PERCUTÁNEA."
    },
    {
      "id": "cmp_13_27",
      "category": "Compendio · Otros",
      "label": "Efusión pleural",
      "type": "checkbox",
      "replacesKey": "cmp_13_27",
      "textActive": "PRESENCIA DE LÍQUIDO EN PLEURA DERECHA.",
      "conclusionText": "EFUSIÓN PLEURAL."
    },
    {
      "id": "cmp_13_40",
      "category": "Compendio · Otros",
      "label": "Efusión pleural bilateral",
      "type": "checkbox",
      "replacesKey": "cmp_13_40",
      "textActive": "SE OBSERVO LÍQUIDO LIBRE EN LA PLEURA BILATERAL.",
      "conclusionText": "EFUSIÓN PLEURAL BILATERAL."
    },
    {
      "id": "cmp_13_33",
      "category": "Compendio · Otros",
      "label": "Colecistitis alitiásica",
      "type": "checkbox",
      "replacesKey": "cmp_13_33",
      "textActive": "COLECISTITIS ALITIÁSICA: DE PAREDES ENGROSADA, SIN LITOS EN SU INTERIOR.",
      "conclusionText": "COLECISTITIS ALITIÁSICA."
    },
    {
      "id": "cmp_13_34",
      "category": "Compendio · Otros",
      "label": "Ascitis",
      "type": "checkbox",
      "replacesKey": "cmp_13_34",
      "textActive": "PRESENCIA DE LÍQUIDO EN CAVIDAD ABDOMINAL.",
      "conclusionText": "ASCITIS."
    },
    {
      "id": "cmp_13_43",
      "category": "Compendio · Otros",
      "label": "Ligeros cambios parenquimatosos hepaticos",
      "type": "checkbox",
      "replacesKey": "cmp_13_43",
      "textActive": "LIGEROS CAMBIOS PARENQUIMATOSOS HEPATICOS: HETEROGÉNEO, DE BORDES REGULARES, CON FOCOS HIPOECOICA, SIN IMÁGENES SÓLIDAS O QUÍSTICAS EN SU INTERIOR.",
      "conclusionText": "LIGEROS CAMBIOS PARENQUIMATOSOS HEPATICOS."
    },
    {
      "id": "cmp_13_38",
      "category": "Compendio · Otros",
      "label": "Hernia incisional",
      "type": "checkbox",
      "replacesKey": "cmp_13_38",
      "textActive": "SE OBSERVA DEFECTO DE PARED A NIVEL DE CICATRIZ QUIRÚRGICA.",
      "conclusionText": "HERNIA INCISIONAL."
    },
    {
      "id": "rep_gorro_frigio",
      "category": "Compendio · Abdomen",
      "label": "Gorro frigio (septum vesicular)",
      "type": "checkbox",
      "replacesKey": "rep_gorro_frigio",
      "textActive": "IMAGEN HIPERECOGÉNICA CON SOMBRA ACÚSTICA POSTERIOR ALREDEDOR DE LA SUPERFICIE DE LA VESÍCULA, SUGESTIVA DE SEPTUM VESICULAR.",
      "conclusionText": "GORRO FRIGIO (SEPTUM VESICULAR)."
    },
    {
      "id": "rep_pseudoquiste_pancreatico",
      "category": "Compendio · Abdomen",
      "label": "Pseudoquiste pancreático",
      "type": "checkbox",
      "replacesKey": "rep_pseudoquiste_pancreatico",
      "textActive": "PÁNCREAS HETEROGÉNEO, AUMENTADO DE TAMAÑO, VISUALIZÁNDOSE UNA IMAGEN HIPERECOGÉNICA, CON CENTRO ANECOICO, DE BORDES REGULARES, CON RESPUESTA AL DOPPLER.",
      "conclusionText": "PSEUDOQUISTE PANCREÁTICO."
    },
    {
      "id": "rep_enterocolitis",
      "category": "Compendio · Abdomen",
      "label": "Enterocolitis",
      "type": "checkbox",
      "replacesKey": "rep_enterocolitis",
      "textActive": "ASAS INTESTINALES DILATADAS.",
      "conclusionText": "SIGNOS DE ENTEROCOLITIS."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "hig",
      "label": "Lesiones hepáticas",
      "seccion": "higado",
      "pref": "HÍGADO",
      "sust": "LESIONES FOCALES",
      "plural": "LESIONES HEPÁTICAS",
      "tipos": [
        "Quiste simple",
        "Hemangioma",
        "Lesión focal sólida hipoecoica",
        "Lesión focal sólida hiperecoica",
        "Lesión focal heterogénea",
        "Calcificación / granuloma"
      ],
      "ubic": "Segmento hepático",
      "lados": [
        "Lóbulo derecho",
        "Lóbulo izquierdo"
      ],
      "lat": true,
      "base": "De forma, tamaño y contornos regulares. Parénquima homogéneo con ecogenicidad conservada."
    },
    {
      "id": "ves",
      "label": "Lesiones de la vesícula",
      "seccion": "vesicula",
      "pref": "VESÍCULA Y VÍAS BILIARES",
      "sust": "LESIONES",
      "plural": "LESIONES VESICULARES",
      "tipos": [
        "Cálculo",
        "Pólipo",
        "Barro biliar (foco)"
      ],
      "ubic": "Ubicación",
      "base": "Vesícula biliar distendida, de paredes finas y regulares (menor de 3 mm). Vía biliar intra y extrahepática de calibre normal (colédoco menor de 6 mm)."
    },
    {
      "id": "pan",
      "label": "Lesiones pancreáticas",
      "seccion": "pancreas",
      "pref": "PÁNCREAS",
      "sust": "LESIONES",
      "plural": "LESIONES PANCREÁTICAS",
      "tipos": [
        "Quiste",
        "Lesión sólida hipoecoica",
        "Calcificación"
      ],
      "ubic": "Detalle",
      "lados": [
        "Cabeza",
        "Cuerpo",
        "Cola"
      ],
      "lat": false,
      "base": "Visualizado en cabeza, cuerpo y cola, de morfología y ecoestructura homogénea habitual. Conducto pancreático principal no dilatado."
    },
    {
      "id": "baz",
      "label": "Lesiones esplénicas",
      "seccion": "bazo",
      "pref": "BAZO",
      "sust": "LESIONES",
      "plural": "LESIONES ESPLÉNICAS",
      "tipos": [
        "Quiste simple",
        "Calcificación",
        "Lesión focal sólida",
        "Hemangioma"
      ],
      "ubic": "Ubicación",
      "base": "De situación habitual, contornos lisos y parénquima homogéneo, con diámetro longitudinal conservado (menor de 120 mm)."
    },
    {
      "id": "rd",
      "label": "Lesiones renales derechas",
      "seccion": "rinon_der",
      "pref": "RIÑON DERECHO",
      "sust": "LESIONES",
      "plural": "LESIONES EN RIÑON DERECHO",
      "tipos": [
        "Quiste simple",
        "Quiste complejo",
        "Litiasis (cálculo)",
        "Masa sólida",
        "Angiomiolipoma"
      ],
      "ubic": "Ubicación",
      "lados": [
        "Polo superior",
        "Tercio medio",
        "Polo inferior"
      ],
      "lat": false,
      "base": "Ortotópico, de forma, tamaño y relación corticomedular conservada.",
      "fam": "renal",
      "famPlural": "LESIONES RENALES",
      "kinds": [
        [
          "^Quiste",
          "QUISTES RENALES"
        ]
      ]
    },
    {
      "id": "ri",
      "label": "Lesiones renales izquierdas",
      "seccion": "rinon_izq",
      "pref": "RIÑON IZQUIERDO",
      "sust": "LESIONES",
      "plural": "LESIONES EN RIÑON IZQUIERDO",
      "tipos": [
        "Quiste simple",
        "Quiste complejo",
        "Litiasis (cálculo)",
        "Masa sólida",
        "Angiomiolipoma"
      ],
      "ubic": "Ubicación",
      "lados": [
        "Polo superior",
        "Tercio medio",
        "Polo inferior"
      ],
      "lat": false,
      "base": "Ortotópico, de forma, tamaño y relación corticomedular conservada.",
      "fam": "renal",
      "famPlural": "LESIONES RENALES",
      "kinds": [
        [
          "^Quiste",
          "QUISTES RENALES"
        ]
      ]
    }
  ],
  "combos": [
    {
      "n": "Colecistectomía + litiasis renal derecha",
      "sel": {
        "colecistectomia": true,
        "litiasis_d": true
      }
    },
    {
      "n": "Colelitiasis + litiasis renal derecha",
      "sel": {
        "colelitiasis": true,
        "litiasis_d": true
      }
    },
    {
      "n": "Colelitiasis + litiasis renal bilateral",
      "sel": {
        "colelitiasis": true,
        "litiasis_d": true,
        "litiasis_i": true
      }
    },
    {
      "n": "Colecistectomía + litiasis renal bilateral",
      "sel": {
        "colecistectomia": true,
        "litiasis_d": true,
        "litiasis_i": true
      }
    },
    {
      "n": "Esteatosis grado I + litiasis renal derecha",
      "sel": {
        "esteatosis_g": "Grado I",
        "litiasis_d": true
      }
    },
    {
      "n": "Esteatosis grado I + litiasis renal izquierda",
      "sel": {
        "esteatosis_g": "Grado I",
        "litiasis_i": true
      }
    },
    {
      "n": "Esteatosis grado I + litiasis renal bilateral",
      "sel": {
        "esteatosis_g": "Grado I",
        "litiasis_d": true,
        "litiasis_i": true
      }
    },
    {
      "n": "Litiasis renal bilateral",
      "sel": {
        "litiasis_d": true,
        "litiasis_i": true
      }
    },
    {
      "n": "Litiasis renal bilateral + dilatación bilateral",
      "sel": {
        "litiasis_d": true,
        "litiasis_i": true,
        "dilat_d": true,
        "dilat_i": true
      }
    },
    {
      "n": "Litiasis renal izquierda + cistitis",
      "sel": {
        "litiasis_i": true,
        "cistitis_ab": true
      }
    },
    {
      "n": "Quiste renal bilateral",
      "sel": {
        "quiste_rd": true,
        "quiste_ri": true
      }
    },
    {
      "n": "Dilatación pielocalicial bilateral",
      "sel": {
        "dilat_d": true,
        "dilat_i": true
      }
    }
  ],
  "revision": 2,
  "corregidos": [
    "colecistectomia",
    "litiasis_d",
    "dilat_d",
    "litiasis_i",
    "dilat_i",
    "esteatosis_g"
  ]
});
