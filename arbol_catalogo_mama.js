/* Catálogo ANDY · Mama · ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía. Reglas editables; cada entidad lleva su referencia. Estado de validación: se marca en la Biblioteca. */
registrarModulo({
 "id": "mama",
 "nombre": "Mama",
 "icono": "🎀",
 "version": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía",
 "minimo": 3,
 "estudio": "mama",
 "campos": [
  {
   "id": "lado",
   "etq": "Mama",
   "tipo": "sel",
   "req": false,
   "ops": [
    "Derecha",
    "Izquierda"
   ],
   "meta": true
  },
  {
   "id": "comp",
   "etq": "Ecogenicidad / ecotextura",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Anecoica",
    "Hipoecoica",
    "Isoecoica",
    "Hiperecoica",
    "Heterogénea",
    "Compleja (quística y sólida)"
   ]
  },
  {
   "id": "forma",
   "etq": "Forma",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Ovalada",
    "Redonda",
    "Irregular"
   ]
  },
  {
   "id": "orient",
   "etq": "Orientación",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Paralela a la piel",
    "No paralela a la piel"
   ]
  },
  {
   "id": "margen",
   "etq": "Márgenes",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Circunscritos",
    "Indistintos",
    "Angulados",
    "Microlobulados",
    "Espiculados"
   ]
  },
  {
   "id": "post",
   "etq": "Características acústicas posteriores",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Sin características posteriores",
    "Refuerzo acústico posterior",
    "Sombra acústica",
    "Patrón combinado"
   ]
  },
  {
   "id": "calc",
   "etq": "Calcificaciones",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Ausentes",
    "Macrocalcificaciones",
    "Microcalcificaciones"
   ]
  },
  {
   "id": "vasc",
   "etq": "Vascularización",
   "tipo": "sel",
   "req": false,
   "ops": [
    "Ausente",
    "Interna",
    "Periférica"
   ]
  },
  {
   "id": "asoc",
   "etq": "Hallazgos asociados",
   "tipo": "multi",
   "req": false,
   "ops": [
    "Ninguno",
    "Distorsión arquitectural",
    "Engrosamiento cutáneo",
    "Edema",
    "Retracción cutánea",
    "Adenopatía axilar",
    "Hilio graso conservado",
    "Compresible",
    "Nivel líquido-ecos",
    "Conducto dilatado"
   ]
  },
  {
   "id": "dim",
   "etq": "Dimensión máxima (mm)",
   "tipo": "num",
   "req": false,
   "meta": true
  },
  {
   "id": "loc",
   "etq": "Localización (horario, cuadrante, distancia al pezón)",
   "tipo": "txt",
   "req": false,
   "meta": true
  }
 ],
 "clasif": {
  "tipo": "birads",
  "nombre": "BI-RADS",
  "reqCat": [
   "comp",
   "forma",
   "orient",
   "margen",
   "post",
   "calc"
  ],
  "tabla": [
   [
    "0",
    "Incompleto: requiere evaluación adicional"
   ],
   [
    "1",
    "Negativo"
   ],
   [
    "2",
    "Hallazgo benigno"
   ],
   [
    "3",
    "Probablemente benigno (riesgo de malignidad ≤2%): seguimiento a corto plazo"
   ],
   [
    "4",
    "Sospechoso (4A, 4B, 4C): evaluación histológica"
   ],
   [
    "5",
    "Altamente sugestivo de malignidad: evaluación histológica"
   ],
   [
    "6",
    "Malignidad comprobada por biopsia"
   ]
  ]
 },
 "entidades": [
  {
   "id": "qs",
   "nombre": "Quiste simple",
   "grupo": "benigna",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: quiste simple",
   "criterios": {
    "comp": [
     "Anecoica"
    ],
    "forma": [
     "Ovalada",
     "Redonda"
    ],
    "orient": [
     "Paralela a la piel"
    ],
    "margen": [
     "Circunscritos"
    ],
    "post": [
     "Refuerzo acústico posterior"
    ],
    "calc": [
     "Ausentes"
    ],
    "vasc": [
     "Ausente"
    ]
   },
   "cat": "2",
   "rec": "Categoría 2: hallazgo benigno; sin seguimiento específico por este hallazgo.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Quiste simple"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 2"
    }
   }
  },
  {
   "id": "qc",
   "nombre": "Quiste complicado",
   "grupo": "benigna",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: quiste complicado",
   "criterios": {
    "comp": [
     "Hipoecoica",
     "Anecoica"
    ],
    "forma": [
     "Ovalada",
     "Redonda"
    ],
    "orient": [
     "Paralela a la piel"
    ],
    "margen": [
     "Circunscritos"
    ],
    "post": [
     "Sin características posteriores",
     "Refuerzo acústico posterior"
    ],
    "calc": [
     "Ausentes"
    ],
    "vasc": [
     "Ausente"
    ],
    "asoc": [
     "Nivel líquido-ecos"
    ]
   },
   "cat": "2-3",
   "rec": "Categoría 2 o 3 según el contexto (múltiple y estable, o solitario con ecos de bajo nivel): criterio del profesional.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Quiste complicado"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 3"
    }
   }
  },
  {
   "id": "fa",
   "nombre": "Fibroadenoma típico (nódulo sólido probablemente benigno)",
   "grupo": "benigna",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: masa sólida probablemente benigna",
   "criterios": {
    "comp": [
     "Hipoecoica",
     "Isoecoica"
    ],
    "forma": [
     "Ovalada"
    ],
    "orient": [
     "Paralela a la piel"
    ],
    "margen": [
     "Circunscritos"
    ],
    "post": [
     "Sin características posteriores",
     "Refuerzo acústico posterior"
    ],
    "calc": [
     "Ausentes"
    ]
   },
   "cat": "3",
   "rec": "Categoría 3: probablemente benigno; seguimiento a corto plazo según protocolo.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Nódulo sólido (fibroadenoma)"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 3"
    }
   }
  },
  {
   "id": "lip",
   "nombre": "Lipoma",
   "grupo": "benigna",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: lesión grasa",
   "criterios": {
    "comp": [
     "Isoecoica",
     "Hiperecoica"
    ],
    "forma": [
     "Ovalada"
    ],
    "margen": [
     "Circunscritos"
    ],
    "calc": [
     "Ausentes"
    ],
    "asoc": [
     "Compresible"
    ]
   },
   "cat": "2",
   "rec": "Categoría 2: hallazgo benigno.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Lipoma"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 2"
    }
   }
  },
  {
   "id": "gan",
   "nombre": "Ganglio intramamario",
   "grupo": "benigna",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: ganglio linfático intramamario",
   "criterios": {
    "forma": [
     "Ovalada"
    ],
    "margen": [
     "Circunscritos"
    ],
    "calc": [
     "Ausentes"
    ],
    "asoc": [
     "Hilio graso conservado"
    ]
   },
   "cat": "2",
   "rec": "Categoría 2: hallazgo benigno.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Ganglio intramamario"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 2"
    }
   }
  },
  {
   "id": "cx",
   "nombre": "Quiste complejo / masa compleja (quística y sólida)",
   "grupo": "potencial maligno",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: masa quística y sólida",
   "criterios": {
    "comp": [
     "Compleja (quística y sólida)"
    ]
   },
   "cat": "4",
   "rec": "Categoría mínima 4: evaluación histológica; subcategoría (4A–4C o 5) a definir por el profesional.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Nódulo sólido sospechoso"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 4"
    }
   }
  },
  {
   "id": "sp",
   "nombre": "Masa con rasgos sospechosos",
   "grupo": "potencial maligno",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: rasgos de sospecha en masas sólidas",
   "alguno": [
    {
     "c": "forma",
     "v": [
      "Irregular"
     ]
    },
    {
     "c": "orient",
     "v": [
      "No paralela a la piel"
     ]
    },
    {
     "c": "margen",
     "v": [
      "Indistintos",
      "Angulados",
      "Microlobulados",
      "Espiculados"
     ]
    },
    {
     "c": "post",
     "v": [
      "Sombra acústica",
      "Patrón combinado"
     ]
    },
    {
     "c": "calc",
     "v": [
      "Microcalcificaciones"
     ]
    }
   ],
   "cat": "4-5",
   "rec": "Categoría mínima 4: evaluación histológica; la subcategoría (4A–4C o 5) la define el profesional.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Nódulo sólido sospechoso"
    ],
    "sel": {
     "id": "birads",
     "op": "BI-RADS 4"
    }
   }
  },
  {
   "id": "abs",
   "nombre": "Colección inflamatoria (absceso / mastitis)",
   "grupo": "benigna",
   "ref": "ACR BI-RADS Atlas, 5.ª edición (2013), léxico de ecografía: hallazgos asociados inflamatorios",
   "alguno": [
    {
     "c": "asoc",
     "v": [
      "Engrosamiento cutáneo",
      "Edema"
     ]
    }
   ],
   "rec": "Correlación clínica; la categoría la asigna el profesional.",
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Colección / absceso"
    ]
   }
  }
 ]
});
