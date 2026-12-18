/* Estudio: Músculo-esquelético. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "musculoesqueletico",
  "title": "Músculo-esquelético",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA MUSCULOESQUELETICA ({reg})",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE.",
    "tendon": "TENDONES: Fibrilar, ecogenicidad y grosor conservados, sin roturas ni calcificaciones.",
    "articulacion": "ARTICULACION: Sin derrame ni sinovitis. Bursas sin distensión.",
    "musculo": "MUSCULATURA: Ecoestructura fibrilar conservada, sin desgarros ni colecciones.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO MUSCULOESQUELETICO SIN ALTERACIONES ECOGRAFICAS.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "reg",
      "label": "Región",
      "default": "hombro derecho"
    },
    {
      "id": "tend",
      "label": "Tendón",
      "default": "supraespinoso"
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": "10"
    },
    {
      "id": "med",
      "label": "Medida de la lesión (cm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "tendinopatia",
      "category": "Tendones",
      "label": "Tendinopatía",
      "type": "checkbox",
      "replacesKey": "tendon",
      "textActive": "TENDONES: Tendón {tend} engrosado, hipoecoico y con pérdida del patrón fibrilar, con hipervascularización.",
      "conclusionText": "TENDINOPATIA DEL {tend} ({reg})."
    },
    {
      "id": "rotura_p",
      "category": "Tendones",
      "label": "Rotura parcial",
      "type": "checkbox",
      "replacesKey": "tendon",
      "textActive": "TENDONES: Tendón {tend} con defecto hipoecoico parcial de {les_mm} mm, sin retracción.",
      "conclusionText": "ROTURA PARCIAL DEL TENDON {tend} ({reg})."
    },
    {
      "id": "rotura_c",
      "category": "Tendones",
      "label": "Rotura completa",
      "type": "checkbox",
      "replacesKey": "tendon",
      "textActive": "TENDONES: Tendón {tend} con solución de continuidad completa y retracción de cabos de {les_mm} mm.",
      "conclusionText": "ROTURA COMPLETA DEL TENDON {tend} ({reg})."
    },
    {
      "id": "calc_tend",
      "category": "Tendones",
      "label": "Tendinitis calcificante",
      "type": "checkbox",
      "replacesKey": "tendon",
      "textActive": "TENDONES: Foco hiperecogénico de {les_mm} mm en el espesor del tendón {tend}, con sombra acústica.",
      "conclusionText": "TENDINITIS CALCIFICANTE DEL {tend} ({reg})."
    },
    {
      "id": "tenosinovitis",
      "category": "Tendones",
      "label": "Tenosinovitis",
      "type": "checkbox",
      "replacesKey": "tendon",
      "textActive": "TENDONES: Líquido en la vaina del tendón {tend} con engrosamiento sinovial e hipervascularización.",
      "conclusionText": "TENOSINOVITIS DEL {tend} ({reg})."
    },
    {
      "id": "derrame",
      "category": "Articulación",
      "label": "Derrame articular",
      "type": "checkbox",
      "replacesKey": "articulacion",
      "textActive": "ARTICULACION: Distensión de la cápsula por líquido anecoico en {reg}.",
      "conclusionText": "DERRAME ARTICULAR EN {reg}."
    },
    {
      "id": "sinovitis",
      "category": "Articulación",
      "label": "Sinovitis",
      "type": "checkbox",
      "replacesKey": "articulacion",
      "textActive": "ARTICULACION: Engrosamiento sinovial hipoecoico con señal Doppler positiva en {reg}.",
      "conclusionText": "SINOVITIS EN {reg}."
    },
    {
      "id": "bursitis",
      "category": "Articulación",
      "label": "Bursitis",
      "type": "checkbox",
      "replacesKey": "articulacion",
      "textActive": "ARTICULACION: Bursa distendida por líquido, con paredes engrosadas, en {reg}.",
      "conclusionText": "BURSITIS EN {reg}."
    },
    {
      "id": "quiste_sin",
      "category": "Articulación",
      "label": "Quiste sinovial",
      "type": "checkbox",
      "replacesKey": "articulacion",
      "textActive": "ARTICULACION: Imagen quística anecoica de {les_mm} mm comunicada con la articulación.",
      "conclusionText": "QUISTE SINOVIAL DE {les_mm} MM EN {reg}."
    },
    {
      "id": "desgarro",
      "category": "Musculatura",
      "label": "Desgarro muscular",
      "type": "checkbox",
      "replacesKey": "musculo",
      "textActive": "MUSCULATURA: Solución de continuidad de fibras musculares con hematoma de {les_mm} mm.",
      "conclusionText": "DESGARRO MUSCULAR CON HEMATOMA DE {les_mm} MM EN {reg}."
    },
    {
      "id": "cmp_11_1",
      "category": "Compendio · Músculo-esquelético",
      "label": "Lesion del Hill-Sachs",
      "type": "checkbox",
      "replacesKey": "cmp_11_1",
      "textActive": "SE OBSERVA SIGNO DE DISCONTINUIDAD EN LA CORTICAL ÓSEA DE LA CABEZA DEL HÚMERO.",
      "conclusionText": "LESION DEL HILL-SACHS."
    },
    {
      "id": "cmp_11_4",
      "category": "Compendio · Músculo-esquelético",
      "label": "Protrusión del menisco lateral",
      "type": "checkbox",
      "replacesKey": "cmp_11_4",
      "textActive": "A NIVEL DEL RECESO LATERAL SE OBSERVA IMAGEN ISOECOGÉNICA, MOVIL, QUE PROTRUYE DESDE LA ARTICULACIÓN DE LA RODILLA.",
      "conclusionText": "PROTRUSIÓN DEL MENISCO LATERAL."
    },
    {
      "id": "cmp_11_5",
      "category": "Compendio · Músculo-esquelético",
      "label": "Artropatía acromioclavicular",
      "type": "checkbox",
      "replacesKey": "cmp_11_5",
      "textActive": "SE OBSERVA ENGROSAMIENTO DE LA ARTICULACIÓN DEL ACROMIO CLAVICULAR.",
      "conclusionText": "ARTROPATÍA ACROMIOCLAVICULAR."
    },
    {
      "id": "cmp_11_7",
      "category": "Compendio · Músculo-esquelético",
      "label": "Bursa proliferativa",
      "type": "checkbox",
      "replacesKey": "cmp_11_7",
      "textActive": "BURSA PROLIFERATIVA: HIPOECOGÉNEA CON PRESENCIA DE LÍQUIDO LIBRE.",
      "conclusionText": "BURSA PROLIFERATIVA."
    },
    {
      "id": "cmp_11_8",
      "category": "Compendio · Músculo-esquelético",
      "label": "Inestabilidad de la articulación acromioclavicular",
      "type": "checkbox",
      "replacesKey": "cmp_11_8",
      "textActive": "SE VISUALIZA ARTICULACIÓN ACROMIOCLAVICULAR SE OBSERVA DESNIVELADA.",
      "conclusionText": "INESTABILIDAD DE LA ARTICULACIÓN ACROMIOCLAVICULAR."
    },
    {
      "id": "cmp_11_9",
      "category": "Compendio · Músculo-esquelético",
      "label": "Artrosis acromio clavicular",
      "type": "checkbox",
      "replacesKey": "cmp_11_9",
      "textActive": "SE OBSERVA PÉRDIDA TOTAL DEL CARTÍLAGO ARTICULAR ACROMIO CLAVICULAR.",
      "conclusionText": "ARTROSIS ACROMIO CLAVICULAR."
    },
    {
      "id": "cmp_11_10",
      "category": "Compendio · Músculo-esquelético",
      "label": "Entesitis del tendón cuádriceps rodilla derecha",
      "type": "checkbox",
      "replacesKey": "cmp_11_10",
      "textActive": "SE OBSERVA ENGROSAMIENTO CON AUMENTO DE LA ECOGENICIDAD DEL TENDÓN CUÁDRICEPS RODILLA DERECHA.",
      "conclusionText": "ENTESITIS DEL TENDÓN CUÁDRICEPS RODILLA DERECHA."
    },
    {
      "id": "cmp_11_13",
      "category": "Compendio · Músculo-esquelético",
      "label": "Desgarro parcial hombro derecho",
      "type": "checkbox",
      "replacesKey": "cmp_11_13",
      "textActive": "DESCONTINUIDAD FIBRILAR.",
      "conclusionText": "DESGARRO PARCIAL HOMBRO DERECHO."
    },
    {
      "id": "cmp_11_15",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinitis del tendón supraespinoso",
      "type": "checkbox",
      "replacesKey": "cmp_11_15",
      "textActive": "TENDÓN SUPRAESPINOSO, ENGROSADO Y AUMENTADO DE TAMAÑO.",
      "conclusionText": "TENDINITIS DEL TENDÓN SUPRAESPINOSO."
    },
    {
      "id": "cmp_11_16",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinopatía cálcica",
      "type": "checkbox",
      "replacesKey": "cmp_11_16",
      "textActive": "SE OBSERVA TENDÓN SUPRAESPINOSO, HIPOECOICO, AUMENTADO DE TAMAÑO, CON PEQUEÑAS IMÁGENES HIPERECOGÉNICAS.",
      "conclusionText": "TENDINOPATÍA CÁLCICA."
    },
    {
      "id": "cmp_11_17",
      "category": "Compendio · Músculo-esquelético",
      "label": "Bursitis subdeltoidea",
      "type": "checkbox",
      "replacesKey": "cmp_11_17",
      "textActive": "PRESENCIA DE LÍQUIDO LIBRE EN BURSA SUBDELTOIDEA.",
      "conclusionText": "BURSITIS SUBDELTOIDEA."
    },
    {
      "id": "cmp_11_35",
      "category": "Compendio · Músculo-esquelético",
      "label": "Bursitis subdeltoidea de hombro derecho",
      "type": "checkbox",
      "replacesKey": "cmp_11_35",
      "textActive": "A NIVEL DE LA BURSA SUBDELTOIDEA, SE VISUALIZA PRESENCIA DE LÍQUIDO LIBRE.",
      "conclusionText": "BURSITIS SUBDELTOIDEA DE HOMBRO DERECHO."
    },
    {
      "id": "cmp_11_18",
      "category": "Compendio · Músculo-esquelético",
      "label": "Entesopatía",
      "type": "checkbox",
      "replacesKey": "cmp_11_18",
      "textActive": "SE VISUALIZA TENDÓN DE CUÁDRICEPS PÉRDIDA DE PATRÓN FIBRILAR, CON AREA ECOGÉNICA Y ANECOICA, CON LA PRESENCIA DE PEQUEÑA CALCIFICACIÓN EN SU INTERIOR.",
      "conclusionText": "ENTESOPATÍA."
    },
    {
      "id": "cmp_11_20",
      "category": "Compendio · Músculo-esquelético",
      "label": "Miositis del esternocleido mastoideo izquierdo",
      "type": "checkbox",
      "replacesKey": "cmp_11_20",
      "textActive": "ENGROSAMIENTO DE LA FIBRA DEL MÚSCULO ESTERNOCLEIDO MASTOIDEO IZQUIERDO.",
      "conclusionText": "MIOSITIS DEL ESTERNOCLEIDO MASTOIDEO IZQUIERDO."
    },
    {
      "id": "cmp_11_22",
      "category": "Compendio · Músculo-esquelético",
      "label": "osteófito en receso medial",
      "type": "checkbox",
      "replacesKey": "cmp_11_22",
      "textActive": "A NIVEL DEL RECESO MEDIAL DE LA RODILLA SE OBSERVA IMAGEN HIPERECOGÉNICA, QUE MIDE {med} CM.",
      "conclusionText": "OSTEÓFITO EN RECESO MEDIAL."
    },
    {
      "id": "cmp_11_23",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinitis",
      "type": "checkbox",
      "replacesKey": "cmp_11_23",
      "textActive": "SE EVIDENCIA TENDÓN ENGROSADO Y AUMENTADO DE TAMAÑO.",
      "conclusionText": "TENDINITIS."
    },
    {
      "id": "cmp_11_25",
      "category": "Compendio · Músculo-esquelético",
      "label": "Bursitis infrarotuliana",
      "type": "checkbox",
      "replacesKey": "cmp_11_25",
      "textActive": "PRESENCIA DE LÍQUIDO LIBRE EN LA BURSA INFRAROTULIANA.",
      "conclusionText": "BURSITIS INFRAROTULIANA."
    },
    {
      "id": "cmp_11_26",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinosis del tendón subescapular",
      "type": "checkbox",
      "replacesKey": "cmp_11_26",
      "textActive": "SE EVIDENCIA TENDÓN SUBESCAPULAR, ENGROSADO Y AUMENTADO DE TAMAÑO.",
      "conclusionText": "TENDINOSIS DEL TENDÓN SUBESCAPULAR."
    },
    {
      "id": "cmp_11_28",
      "category": "Compendio · Músculo-esquelético",
      "label": "Entesitis aquílea",
      "type": "checkbox",
      "replacesKey": "cmp_11_28",
      "textActive": "A NIVEL DE PIE DERECHO, SE OBSERVA ENGROSAMIENTO CON AUMENTO DE LA ECOGENICIDAD DEL TENDÓN DE AQUILES, AL MOMENTO DEL ESTUDIO.",
      "conclusionText": "ENTESITIS AQUÍLEA."
    },
    {
      "id": "cmp_11_29",
      "category": "Compendio · Músculo-esquelético",
      "label": "Inflamación del compartimiento extensor de la mano derecha",
      "type": "checkbox",
      "replacesKey": "cmp_11_29",
      "textActive": "A NIVEL DE PARTES BLANDAS DE LA MANO DERECHA, EN COMPARTIMIENTO EXTENSOR, OBSERVÁNDOSE AUMENTO FOCAL DE LA ECOGENICIDAD DEL TEJIDO BLANDO.",
      "conclusionText": "INFLAMACIÓN DEL COMPARTIMIENTO EXTENSOR DE LA MANO DERECHA."
    },
    {
      "id": "cmp_11_31",
      "category": "Compendio · Músculo-esquelético",
      "label": "Rotura del tendón supraespinoso con pérdida de la convexidad y afectación sustancial",
      "type": "checkbox",
      "replacesKey": "cmp_11_31",
      "textActive": "SE EVIDENCIA ROTURA DEL GROSOR TOTAL CON PÉRDIDA DE LA CONVEXIDAD Y AFECTACIÓN SUSTANCIAL.",
      "conclusionText": "ROTURA DEL TENDÓN SUPRAESPINOSO CON PÉRDIDA DE LA CONVEXIDAD Y AFECTACIÓN SUSTANCIAL."
    },
    {
      "id": "cmp_11_32",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinitis del bíceps braquial",
      "type": "checkbox",
      "replacesKey": "cmp_11_32",
      "textActive": "TENDÓN BÍCEPS BRAQUIAL, SE OBSERVA ENGROSADO Y AUMENTADO DE TAMAÑO.",
      "conclusionText": "TENDINITIS DEL BÍCEPS BRAQUIAL."
    },
    {
      "id": "cmp_11_33",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinosis del tendón supraespinoso",
      "type": "checkbox",
      "replacesKey": "cmp_11_33",
      "textActive": "TENDÓN SUPRAESPINOSO, SE EVIDENCIA ENGROSADO Y AUMENTADO DE TAMAÑO.",
      "conclusionText": "TENDINOSIS DEL TENDÓN SUPRAESPINOSO."
    },
    {
      "id": "cmp_11_36",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tenosinovitis de tendón flexor común 3er dedo de la mano derecha",
      "type": "checkbox",
      "replacesKey": "cmp_11_36",
      "textActive": "SE OBSERVA ENGROSAMIENTO DE TENDÓN FLEXOR COMN DE LA MANO DEL 3ER DEDO DE LA MANO DERECHA, CON PRESENCIA DE PEQUEÑA COLECCIÓN LIQUIDA EN SU PERIFERIA.",
      "conclusionText": "TENOSINOVITIS DE TENDÓN FLEXOR COMÚN 3ER DEDO DE LA MANO DERECHA."
    },
    {
      "id": "cmp_11_40",
      "category": "Compendio · Músculo-esquelético",
      "label": "Inflamación del tendón de pulgar derecho",
      "type": "checkbox",
      "replacesKey": "cmp_11_40",
      "textActive": "A NIVEL DE PULGAR DERECHO, SE OBSERVA EN TENDÓN FLEXOR LARGO, AUMENTO FOCAL DE LA ECOGENICIDAD DEL TEJIDO BLANDO.",
      "conclusionText": "INFLAMACIÓN DEL TENDÓN DE PULGAR DERECHO."
    },
    {
      "id": "cmp_11_41",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tenosinovitis del tendón de la porción larga del bíceps braquial",
      "type": "checkbox",
      "replacesKey": "cmp_11_41",
      "textActive": "SE OBSERVA TENDÓN DE LA PORCIÓN LARGA DEL BÍCEPS BRAQUIAL, AUMENTADO DE TAMAÑO, CON PRESENCIA DE LÍQUIDO.",
      "conclusionText": "TENOSINOVITIS DEL TENDÓN DE LA PORCIÓN LARGA DEL BÍCEPS BRAQUIAL."
    },
    {
      "id": "cmp_11_42",
      "category": "Compendio · Músculo-esquelético",
      "label": "Rotura del grosor total y signo de la rueda pinchada del tendón supraespinoso",
      "type": "checkbox",
      "replacesKey": "cmp_11_42",
      "textActive": "SE VISUALIZA PÉRDIDA DE LA CONTINUIDAD TOTAL DEL TENDÓN SUPRAESPINOSO Y SIGNO DE LA RUEDA PINCHADA.",
      "conclusionText": "ROTURA DEL GROSOR TOTAL Y SIGNO DE LA RUEDA PINCHADA DEL TENDÓN SUPRAESPINOSO."
    },
    {
      "id": "cmp_11_43",
      "category": "Compendio · Músculo-esquelético",
      "label": "Tendinosis del tendón subescapular y supraespinoso",
      "type": "checkbox",
      "replacesKey": "cmp_11_43",
      "textActive": "SE VISUALIZA TENDÓN SUBESCAPULAR Y SUPRAESPINOSO, ENGROSADO, AUMENTADO DE TAMAÑO, SIN PRESENCIA DE LÍQUIDO.",
      "conclusionText": "TENDINOSIS DEL TENDÓN SUBESCAPULAR Y SUPRAESPINOSO."
    },
    {
      "id": "cmp_11_44",
      "category": "Compendio · Músculo-esquelético",
      "label": "Desgarro parcial con afección intrasustancia del tendón supraespinoso",
      "type": "checkbox",
      "replacesKey": "cmp_11_44",
      "textActive": "TENDÓN SUPRAESPINOSO, ENGROSADO, AUMENTADO DE TAMAÑO, CON DESCONTINUIDAD FIBRILAR, CON AFECTACIÓN DE INTRASUSTANCIA DEL TENDÓN.",
      "conclusionText": "DESGARRO PARCIAL CON AFECCIÓN INTRASUSTANCIA DEL TENDÓN SUPRAESPINOSO."
    },
    {
      "id": "cmp_11_45",
      "category": "Compendio · Músculo-esquelético",
      "label": "Degeneración meniscal lateral y medial",
      "type": "checkbox",
      "replacesKey": "cmp_11_45",
      "textActive": "A NIVEL DEL MENISCO LATERAL Y MEDIAL, SE EVIDENCIA DEGENERACIÓN.",
      "conclusionText": "DEGENERACIÓN MENISCAL LATERAL Y MEDIAL."
    },
    {
      "id": "cmp_11_47",
      "category": "Compendio · Músculo-esquelético",
      "label": "Derrame articular en receso supra-patelar y lateral",
      "type": "checkbox",
      "replacesKey": "cmp_11_47",
      "textActive": "A NIVEL ARTICULAR EN RECESO SUPRAPATELAR Y LATERAL, SE OBSERVA PRESENCIA DE LÍQUIDO.",
      "conclusionText": "DERRAME ARTICULAR EN RECESO SUPRA-PATELAR Y LATERAL."
    },
    {
      "id": "cmp_13_46",
      "category": "Compendio · Otros",
      "label": "Entesopatía calcificante",
      "type": "checkbox",
      "replacesKey": "cmp_13_46",
      "textActive": "LÍQUIDO LIBRE Y CALCIFICACIONES A NIVEL DE LA ENTESIS.",
      "conclusionText": "ENTESOPATÍA CALCIFICANTE."
    },
    {
      "id": "cmp_13_47",
      "category": "Compendio · Otros",
      "label": "Entesopatía calcificante del tríceps",
      "type": "checkbox",
      "replacesKey": "cmp_13_47",
      "textActive": "A NIVEL DE LA ENTESIS DEL TRÍCEPS, SE OBSERVA IMAGEN HIPERECOGÉNICA, QUE MIDE {med} CM.",
      "conclusionText": "ENTESOPATÍA CALCIFICANTE DEL TRÍCEPS."
    },
    {
      "id": "rep_capsulitis",
      "category": "Compendio · Músculo-esquelético",
      "label": "Capsulitis",
      "type": "checkbox",
      "replacesKey": "rep_capsulitis",
      "textActive": "SE VISUALIZA LA CÁPSULA ARTICULAR HIPOECOGÉNICA, AUMENTADA DE TAMAÑO.",
      "conclusionText": "CAPSULITIS."
    },
    {
      "id": "rep_bursitis_infrarrotuliana",
      "category": "Compendio · Músculo-esquelético",
      "label": "Bursitis infrarrotuliana",
      "type": "checkbox",
      "replacesKey": "rep_bursitis_infrarrotuliana",
      "textActive": "SE OBSERVA LÍQUIDO LIBRE EN LA BURSA INFRARROTULIANA.",
      "conclusionText": "BURSITIS INFRARROTULIANA."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "te",
      "label": "Lesiones tendinosas",
      "seccion": "tendon",
      "pref": "TENDONES",
      "sust": "LESIONES",
      "plural": "LESIONES TENDINOSAS",
      "tipos": [
        "Tendinopatía",
        "Rotura parcial",
        "Rotura completa",
        "Calcificación"
      ],
      "ubic": "Tendón",
      "lados": [
        "Derecho",
        "Izquierdo"
      ],
      "lat": true,
      "base": "Fibrilar, ecogenicidad y grosor conservados."
    }
  ]
});
