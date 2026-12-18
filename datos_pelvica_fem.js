/* Estudio: Pélvica Suprapúbica Fem.. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "pelvica_fem",
  "title": "Pélvica Suprapúbica Fem.",
  "icon": "fa-solid fa-venus",
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "normalSections": {
    "header": "SONOGRAFÍA PÉLVICA",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR CONVEXO, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE:",
    "utero": "ÚTERO: EN ANTEROVERSIÓN, DE BORDES REGULARES, HOMOGÉNEO. LÍNEA ENDOMETRIAL MIDE {endo_cm} CM. CÉRVIX CERRADO.",
    "endometrio": "",
    "ovd": "OVARIO DERECHO: DE TAMAÑO ADECUADO Y BORDES REGULARES.",
    "ovi": "OVARIO IZQUIERDO: DE TAMAÑO ADECUADO Y BORDES REGULARES.",
    "vejiga": "VEJIGA: ANECOICA, DE PAREDES FINAS.",
    "liquido": "SIN EVIDENCIA DE LÍQUIDO LIBRE EN CAVIDAD PÉLVICA AL MOMENTO DEL ESTUDIO.",
    "medidas": "VER MEDIDAS ANEXAS EN LAS IMÁGENES.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nSIN HALLAZGOS PATOLÓGICOS AL MOMENTO DEL ESTUDIO.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "utero_l",
      "label": "Útero Long. (mm)",
      "default": "74"
    },
    {
      "id": "utero_ap",
      "label": "Útero AP (mm)",
      "default": "38"
    },
    {
      "id": "utero_t",
      "label": "Útero Trans. (mm)",
      "default": "44"
    },
    {
      "id": "endo_mm",
      "label": "Endometrio (mm)",
      "default": "7"
    },
    {
      "id": "mioma_mm",
      "label": "Mioma FIGO (mm)",
      "default": "24"
    },
    {
      "id": "od_mm",
      "label": "Ovario Der. (mm)",
      "default": "28x19"
    },
    {
      "id": "oi_mm",
      "label": "Ovario Izq. (mm)",
      "default": "29x18"
    },
    {
      "id": "quiste_ov_mm",
      "label": "Quiste Ov. (mm)",
      "default": "32"
    },
    {
      "id": "les",
      "label": "Lesión (mm)",
      "default": "30"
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
      "id": "endo_cm",
      "label": "Línea endometrial (cm)",
      "default": ""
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
      "id": "miomatosis_figo",
      "category": "Útero (Clasificación FIGO)",
      "label": "Miomatosis Uterina (FIGO)",
      "type": "select",
      "options": [
        "Sin Miomas",
        "FIGO 0 (Submucoso pediculado intracavitario)",
        "FIGO 1 (Submucoso <50% intramural)",
        "FIGO 2 (Submucoso >=50% intramural)",
        "FIGO 3 (100% intramural en contacto endometrial)",
        "FIGO 4 (Intramural puro)",
        "FIGO 5 (Subseroso >=50% intramural)",
        "FIGO 6 (Subseroso <50% intramural)",
        "FIGO 7 (Subseroso pediculado)",
        "FIGO 8 (Cervical / Otros)"
      ],
      "replacesKey": "utero",
      "texts": {
        "FIGO 0 (Submucoso pediculado intracavitario)": "UTERO: En AVF, mide {utero_l} x {utero_ap} x {utero_t} mm. En el interior de la cavidad endometrial se observa nódulo sólido hipoecoico bien delimitado de {mioma_mm} mm, completamente intracavitario (Mioma FIGO 0).",
        "FIGO 1 (Submucoso <50% intramural)": "UTERO: En AVF, mide {utero_l} x {utero_ap} x {utero_t} mm. Se identifica nódulo miomatoso hipoecoico de {mioma_mm} mm de predominio submucoso con menos del 50% de componente intramural, que distorsiona la línea endometrial (Mioma FIGO 1).",
        "FIGO 2 (Submucoso >=50% intramural)": "UTERO: En AVF, mide {utero_l} x {utero_ap} x {utero_t} mm. Presenta nódulo miometrial hipoecoico de {mioma_mm} mm que impronta en la cavidad endometrial con componente intramural mayor o igual al 50% (Mioma FIGO 2).",
        "FIGO 3 (100% intramural en contacto endometrial)": "UTERO: En AVF, mide {utero_l} x {utero_ap} x {utero_t} mm. En el espesor miometrial se observa nódulo hipoecoico bien definido de {mioma_mm} mm totalmente intramural pero en contacto directo con la basal endometrial (Mioma FIGO 3).",
        "FIGO 4 (Intramural puro)": "UTERO: En AVF, mide {utero_l} x {utero_ap} x {utero_t} mm. En pared miometrial se identifica nódulo sólido hipoecoico bien circunscrito de {mioma_mm} mm, sin contacto con endometrio ni deformación de la serosa (Mioma FIGO 4).",
        "FIGO 5 (Subseroso >=50% intramural)": "UTERO: De contornos lobulados, mide {utero_l} x {utero_ap} x {utero_t} mm. Nódulo miomatoso hipoecoico de {mioma_mm} mm que abomba la serosa uterina manteniendo al menos el 50% de su volumen intramural (Mioma FIGO 5).",
        "FIGO 6 (Subseroso <50% intramural)": "UTERO: De contornos lobulados, mide {utero_l} x {utero_ap} x {utero_t} mm. En superficie externa se observa nódulo sólido hipoecoico exofítico de {mioma_mm} mm con menos del 50% de extensión intramural (Mioma FIGO 6).",
        "FIGO 7 (Subseroso pediculado)": "UTERO: En AVF, mide {utero_l} x {utero_ap} x {utero_t} mm. Adherido a la serosa uterina mediante pedículo vascular se observa nódulo sólido hipoecoico bien delimitado de {mioma_mm} mm (Mioma FIGO 7).",
        "FIGO 8 (Cervical / Otros)": "UTERO: Cuerpo uterino de {utero_l} x {utero_ap} x {utero_t} mm. A nivel del estroma cervical se identifica nódulo sólido hipoecoico bien circunscrito de {mioma_mm} mm (Mioma FIGO 8)."
      },
      "conclusionMap": {
        "FIGO 0 (Submucoso pediculado intracavitario)": "MIOMA UTERINO SUBMUCOSO INTRACAVITARIO (FIGO 0).",
        "FIGO 1 (Submucoso <50% intramural)": "MIOMA UTERINO SUBMUCOSO (FIGO 1).",
        "FIGO 2 (Submucoso >=50% intramural)": "MIOMA UTERINO SUBMUCOSO-INTRAMURAL (FIGO 2).",
        "FIGO 3 (100% intramural en contacto endometrial)": "MIOMA UTERINO INTRAMURAL (FIGO 3).",
        "FIGO 4 (Intramural puro)": "MIOMA UTERINO INTRAMURAL (FIGO 4).",
        "FIGO 5 (Subseroso >=50% intramural)": "MIOMA UTERINO SUBSEROSO-INTRAMURAL (FIGO 5).",
        "FIGO 6 (Subseroso <50% intramural)": "MIOMA UTERINO SUBSEROSO (FIGO 6).",
        "FIGO 7 (Subseroso pediculado)": "MIOMA UTERINO SUBSEROSO PEDICULADO (FIGO 7).",
        "FIGO 8 (Cervical / Otros)": "MIOMA CERVICAL (FIGO 8)."
      }
    },
    {
      "id": "adenomiosis",
      "category": "Útero (Clasificación FIGO)",
      "label": "Signos de Adenomiosis",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: Globuloso y asimétrico, con diámetros de {utero_l} x {utero_ap} x {utero_t} mm. Miometrio de ecoestructura heterogénea con estriaciones lineales ecogénicas, pequeños quistes subendometriales y pérdida de definición de la zona de unión endomiometrial.",
      "conclusionText": "HALLAZGOS SONOGRAFICOS SUGERENTES DE ADENOMIOSIS UTERINA."
    },
    {
      "id": "engrosamiento_endometrial",
      "category": "Endometrio",
      "label": "Engrosamiento Endometrial",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Central, difusamente engrosado y ecogénico, alcanzando un espesor máximo de {endo_mm} mm, a correlacionar con fase del ciclo menstrual y antecedentes clínicos.",
      "conclusionText": "ENGROSAMIENTO ENDOMETRIAL A CORRELACIONAR CLINICAMENTE."
    },
    {
      "id": "morfologia_poliquistica_d",
      "category": "Ovarios y Anexos",
      "label": "Morfología Ovárica Poliquística (PCOM) OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Aumentado de volumen ({od_mm} mm), con estroma central ecogénico prominente y múltiples folículos antrales pequeños (2 a 9 mm) distribuidos predominantemente en la periferia cortical, compatible con morfología ovárica poliquística.",
      "conclusionText": "MORFOLOGÍA OVÁRICA POLIQUÍSTICA (A CORRELACIONAR CON CRITERIOS CLÍNICO-HORMONALES) EN OVARIO DERECHO."
    },
    {
      "id": "morfologia_poliquistica_i",
      "category": "Ovarios y Anexos",
      "label": "Morfología Ovárica Poliquística (PCOM) OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Aumentado de volumen ({oi_mm} mm), con estroma central ecogénico prominente y múltiples folículos antrales pequeños (2 a 9 mm) distribuidos predominantemente en la periferia cortical, compatible con morfología ovárica poliquística.",
      "conclusionText": "MORFOLOGÍA OVÁRICA POLIQUÍSTICA (A CORRELACIONAR CON CRITERIOS CLÍNICO-HORMONALES) EN OVARIO IZQUIERDO."
    },
    {
      "id": "quiste_ovarico_simple_d",
      "category": "Ovarios y Anexos",
      "label": "Quiste Ovárico Simple Unilocular OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Se identifica lesión quística unilocular de {les_d} mm, de contenido anecoico homogéneo, pared fina y lisa, sin tabiques ni proyecciones papilares internas (O-RADS 2), con refuerzo acústico posterior.",
      "conclusionText": "QUISTE OVÁRICO SIMPLE UNILOCULAR (O-RADS 2) EN OVARIO DERECHO."
    },
    {
      "id": "quiste_ovarico_simple_i",
      "category": "Ovarios y Anexos",
      "label": "Quiste Ovárico Simple Unilocular OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Se identifica lesión quística unilocular de {les_i} mm, de contenido anecoico homogéneo, pared fina y lisa, sin tabiques ni proyecciones papilares internas (O-RADS 2), con refuerzo acústico posterior.",
      "conclusionText": "QUISTE OVÁRICO SIMPLE UNILOCULAR (O-RADS 2) EN OVARIO IZQUIERDO."
    },
    {
      "id": "quiste_hemorragico_d",
      "category": "Ovarios y Anexos",
      "label": "Quiste Hemorrágico / Cuerpo Lúteo OD",
      "type": "select",
      "options": [
        "Ninguno",
        "Ovario Derecho",
        "Ovario Izquierdo"
      ],
      "replacesKey": "ovd",
      "texts": {
        "Ovario Derecho": "OVARIO DERECHO: Ovario izquierdo conservado ({oi_mm} mm). En ovario derecho se aprecia formación quística de {quiste_ov_mm} mm con finos tractos reticulares internos en patrón de encaje y refuerzo acústico posterior, sin vascularización interna al Doppler color, compatible con quiste hemorrágico / cuerpo lúteo.",
        "Ovario Izquierdo": "OVARIO DERECHO: Ovario derecho conservado ({od_mm} mm). En ovario izquierdo se observa imagen quística de {quiste_ov_mm} mm con ecos internos en patrón reticular fino y pared ligeramente ecogénica, sugestiva de quiste hemorrágico en evolución."
      },
      "conclusionMap": {
        "Ovario Derecho": "QUISTE HEMORRAGICO / CUERPO LUTEO EN OVARIO DERECHO EN OVARIO DERECHO.",
        "Ovario Izquierdo": "QUISTE HEMORRAGICO / CUERPO LUTEO EN OVARIO IZQUIERDO EN OVARIO DERECHO."
      }
    },
    {
      "id": "quiste_hemorragico_i",
      "category": "Ovarios y Anexos",
      "label": "Quiste Hemorrágico / Cuerpo Lúteo OI",
      "type": "select",
      "options": [
        "Ninguno",
        "Ovario Derecho",
        "Ovario Izquierdo"
      ],
      "replacesKey": "ovi",
      "texts": {
        "Ovario Derecho": "OVARIO IZQUIERDO: Ovario izquierdo conservado ({oi_mm} mm). En ovario derecho se aprecia formación quística de {quiste_ov_mm} mm con finos tractos reticulares internos en patrón de encaje y refuerzo acústico posterior, sin vascularización interna al Doppler color, compatible con quiste hemorrágico / cuerpo lúteo.",
        "Ovario Izquierdo": "OVARIO IZQUIERDO: Ovario derecho conservado ({od_mm} mm). En ovario izquierdo se observa imagen quística de {quiste_ov_mm} mm con ecos internos en patrón reticular fino y pared ligeramente ecogénica, sugestiva de quiste hemorrágico en evolución."
      },
      "conclusionMap": {
        "Ovario Derecho": "QUISTE HEMORRAGICO / CUERPO LUTEO EN OVARIO DERECHO EN OVARIO IZQUIERDO.",
        "Ovario Izquierdo": "QUISTE HEMORRAGICO / CUERPO LUTEO EN OVARIO IZQUIERDO EN OVARIO IZQUIERDO."
      }
    },
    {
      "id": "liquido_douglas",
      "category": "Fondo de Saco",
      "label": "Líquido Libre en Fondo de Saco de Douglas",
      "type": "checkbox",
      "replacesKey": "liquido",
      "textActive": "FONDO DE SACO DE DOUGLAS: Presencia de escasa a moderada cantidad de líquido libre anecoico en fondo de saco posterior.",
      "conclusionText": "LIQUIDO LIBRE EN FONDO DE SACO DE DOUGLAS."
    },
    {
      "id": "retro_sp",
      "category": "Útero",
      "label": "Útero retroverso",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: En retroversión, de forma y tamaño normales ({utero_l} x {utero_ap} x {utero_t} mm).",
      "conclusionText": "UTERO EN RETROVERSION."
    },
    {
      "id": "histerect",
      "category": "Útero",
      "label": "Ausencia de útero (histerectomía)",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: No visualizado (antecedente de histerectomía).",
      "conclusionText": "ESTADO POSTHISTERECTOMIA."
    },
    {
      "id": "bicorne",
      "category": "Útero",
      "label": "Malformación uterina",
      "type": "checkbox",
      "replacesKey": "utero",
      "textActive": "UTERO: Con fondo escotado y dos cuernos separados, sugestivo de malformación mülleriana.",
      "conclusionText": "SOSPECHA DE MALFORMACION UTERINA. SE SUGIERE RM/HISTEROSALPINGOGRAFIA."
    },
    {
      "id": "diu_sp",
      "category": "Endometrio",
      "label": "DIU en cavidad",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Dispositivo intrauterino hiperecogénico con sombra acústica en la cavidad.",
      "conclusionText": "DISPOSITIVO INTRAUTERINO EN CAVIDAD."
    },
    {
      "id": "hematometra",
      "category": "Endometrio",
      "label": "Hematómetra / colección",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Cavidad distendida con contenido hipoecoico homogéneo.",
      "conclusionText": "COLECCION INTRAUTERINA (HEMATOMETRA)."
    },
    {
      "id": "polipo_sp",
      "category": "Endometrio",
      "label": "Pólipo endometrial",
      "type": "checkbox",
      "replacesKey": "endometrio",
      "textActive": "ENDOMETRIO: Imagen ovalada hiperecogénica de {les} mm.",
      "conclusionText": "IMAGEN SUGESTIVA DE POLIPO ENDOMETRIAL DE {les} MM."
    },
    {
      "id": "endometrioma_sp_d",
      "category": "Ovarios",
      "label": "Endometrioma OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Lesión quística de {les_d} mm con ecos de bajo nivel homogéneos en vidrio esmerilado.",
      "conclusionText": "ENDOMETRIOMA DE {les_d} MM EN OVARIO DERECHO."
    },
    {
      "id": "endometrioma_sp_i",
      "category": "Ovarios",
      "label": "Endometrioma OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Lesión quística de {les_i} mm con ecos de bajo nivel homogéneos en vidrio esmerilado.",
      "conclusionText": "ENDOMETRIOMA DE {les_i} MM EN OVARIO IZQUIERDO."
    },
    {
      "id": "dermoide_d",
      "category": "Ovarios",
      "label": "Quiste dermoide OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Lesión de {les_d} mm con áreas hiperecogénicas, sombra acústica y líneas ecogénicas.",
      "conclusionText": "LESION ANEXIAL COMPATIBLE CON TERATOMA MADURO DE {les_d} MM EN OVARIO DERECHO."
    },
    {
      "id": "dermoide_i",
      "category": "Ovarios",
      "label": "Quiste dermoide OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Lesión de {les_i} mm con áreas hiperecogénicas, sombra acústica y líneas ecogénicas.",
      "conclusionText": "LESION ANEXIAL COMPATIBLE CON TERATOMA MADURO DE {les_i} MM EN OVARIO IZQUIERDO."
    },
    {
      "id": "masa_anexial_d",
      "category": "Ovarios",
      "label": "Masa anexial compleja OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Masa anexial heterogénea de {les_d} mm con componentes sólidos y tabiques gruesos.",
      "conclusionText": "MASA ANEXIAL COMPLEJA DE {les_d} MM. SE SUGIERE RM Y MARCADORES EN OVARIO DERECHO."
    },
    {
      "id": "masa_anexial_i",
      "category": "Ovarios",
      "label": "Masa anexial compleja OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Masa anexial heterogénea de {les_i} mm con componentes sólidos y tabiques gruesos.",
      "conclusionText": "MASA ANEXIAL COMPLEJA DE {les_i} MM. SE SUGIERE RM Y MARCADORES EN OVARIO IZQUIERDO."
    },
    {
      "id": "hidrosalp_sp_d",
      "category": "Ovarios",
      "label": "Hidrosálpinx OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Estructura tubular anecoica con tabiques incompletos en región anexial.",
      "conclusionText": "HIDROSALPINX EN OVARIO DERECHO."
    },
    {
      "id": "hidrosalp_sp_i",
      "category": "Ovarios",
      "label": "Hidrosálpinx OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Estructura tubular anecoica con tabiques incompletos en región anexial.",
      "conclusionText": "HIDROSALPINX EN OVARIO IZQUIERDO."
    },
    {
      "id": "eto_d",
      "category": "Ovarios",
      "label": "Absceso tuboovárico OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Masa anexial compleja multiloculada con ecos internos y engrosamiento parietal.",
      "conclusionText": "MASA ANEXIAL COMPATIBLE CON ABSCESO TUBOOVARICO. CORRELACION CLINICA EN OVARIO DERECHO."
    },
    {
      "id": "eto_i",
      "category": "Ovarios",
      "label": "Absceso tuboovárico OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Masa anexial compleja multiloculada con ecos internos y engrosamiento parietal.",
      "conclusionText": "MASA ANEXIAL COMPATIBLE CON ABSCESO TUBOOVARICO. CORRELACION CLINICA EN OVARIO IZQUIERDO."
    },
    {
      "id": "lit_vej_sp",
      "category": "Vejiga",
      "label": "Litiasis vesical",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Imagen hiperecogénica móvil con sombra acústica de {ves_lit} mm.",
      "conclusionText": "LITIASIS VESICAL DE {ves_lit} MM."
    },
    {
      "id": "cistitis_sp",
      "category": "Vejiga",
      "label": "Cistitis (pared engrosada)",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Pared engrosada de {pared_v} mm con ecos en suspensión.",
      "conclusionText": "ENGROSAMIENTO PARIETAL VESICAL ({pared_v} MM)."
    },
    {
      "id": "quiste_hem_sp_d",
      "category": "Ovarios",
      "label": "Quiste hemorrágico OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: Quiste de {les_d} mm con ecos internos en retículo, sin flujo interno.",
      "conclusionText": "QUISTE HEMORRAGICO DE {les_d} MM EN OVARIO DERECHO."
    },
    {
      "id": "quiste_hem_sp_i",
      "category": "Ovarios",
      "label": "Quiste hemorrágico OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: Quiste de {les_i} mm con ecos internos en retículo, sin flujo interno.",
      "conclusionText": "QUISTE HEMORRAGICO DE {les_i} MM EN OVARIO IZQUIERDO."
    },
    {
      "id": "ascitis_p",
      "category": "Douglas",
      "label": "Líquido libre abundante",
      "type": "checkbox",
      "replacesKey": "liquido",
      "textActive": "FONDO DE SACO: Líquido libre anecoico en cantidad abundante en pelvis.",
      "conclusionText": "LIQUIDO LIBRE PELVICO ABUNDANTE."
    },
    {
      "id": "ovario_no_d",
      "category": "Ovarios",
      "label": "Ovarios no visualizados OD",
      "type": "checkbox",
      "replacesKey": "ovd",
      "textActive": "OVARIO DERECHO: No visualizados por vía suprapúbica por interposición de gas o habitus.",
      "conclusionText": "OVARIOS NO VALORABLES POR VIA SUPRAPUBICA EN OVARIO DERECHO."
    },
    {
      "id": "ovario_no_i",
      "category": "Ovarios",
      "label": "Ovarios no visualizados OI",
      "type": "checkbox",
      "replacesKey": "ovi",
      "textActive": "OVARIO IZQUIERDO: No visualizados por vía suprapúbica por interposición de gas o habitus.",
      "conclusionText": "OVARIOS NO VALORABLES POR VIA SUPRAPUBICA EN OVARIO IZQUIERDO."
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
      "replacesKey": "liquido",
      "texts": {
        "Ligera cantidad (fondo de saco)": "SE OBSERVA LIGERA CANTIDAD DE LÍQUIDO EN FONDO DE SACO DE DOUGLAS.",
        "Moderada cantidad": "SE OBSERVA MODERADA CANTIDAD DE LÍQUIDO LIBRE EN CAVIDAD PÉLVICA.",
        "Abundante": "SE OBSERVA ABUNDANTE LÍQUIDO LIBRE EN CAVIDAD PÉLVICA."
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
      "id": "cmp_10_16",
      "category": "Compendio · Partes blandas",
      "label": "Quistes de naboth",
      "type": "checkbox",
      "replacesKey": "cmp_10_16",
      "textActive": "SE EVIDENCIA A NIVEL DEL CÉRVIX, VARIAS IMÁGENES ANECOICAS, REDONDEADAS, DE BORDES REGULARES, MIDIENDO LA MAYOR {med} CM.",
      "conclusionText": "QUISTES DE NABOTH."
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
      "base": "EN ANTEROVERSIÓN, DE BORDES REGULARES, HOMOGÉNEO. LÍNEA ENDOMETRIAL MIDE {endo_cm} CM. CÉRVIX CERRADO."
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
      "base": "DE TAMAÑO ADECUADO Y BORDES REGULARES.",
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
      "base": "DE TAMAÑO ADECUADO Y BORDES REGULARES.",
      "fam": "ovario",
      "famPlural": "LESIONES OVÁRICAS",
      "kinds": [
        [
          "^Quiste",
          "QUISTES OVÁRICOS"
        ]
      ]
    }
  ],
  "combos": [
    {
      "n": "LL FSD + quiste simple OD",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "quiste_ovarico_simple_d": true
      }
    },
    {
      "n": "LL FSD + quiste simple OI",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "quiste_ovarico_simple_i": true
      }
    },
    {
      "n": "LL FSD + poliquístico bilateral",
      "sel": {
        "ll_fsd": "Ligera cantidad (fondo de saco)",
        "morfologia_poliquistica_d": true,
        "morfologia_poliquistica_i": true
      }
    },
    {
      "n": "Poliquístico bilateral",
      "sel": {
        "morfologia_poliquistica_d": true,
        "morfologia_poliquistica_i": true
      }
    }
  ],
  "revision": 2,
  "corregidos": [
    "morfologia_poliquistica_d",
    "morfologia_poliquistica_i",
    "quiste_ovarico_simple_d",
    "quiste_ovarico_simple_i"
  ]
});
