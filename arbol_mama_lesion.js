/* Andy IA · árbol: Lesión mamaria (BI-RADS). Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "mama_lesion",
 "titulo": "Lesión mamaria (BI-RADS)",
 "icono": "🎀",
 "area": "Mama",
 "claves": "mama lesion quiste fibroadenoma birads nodulo lipoma ganglio absceso",
 "nodos": {
  "inicio": {
   "p": "¿De qué mama hablamos?",
   "ops": [
    {
     "t": "Derecha",
     "ir": "m1",
     "set": {
      "lado": "d"
     }
    },
    {
     "t": "Izquierda",
     "ir": "m1",
     "set": {
      "lado": "i"
     }
    }
   ]
  },
  "m1": {
   "p": "¿Qué tipo de lesión es?",
   "ops": [
    {
     "t": "Anecoica (líquido claro)",
     "ir": "mq"
    },
    {
     "t": "Sólida",
     "ir": "ms"
    },
    {
     "t": "Líquido con ecos o tabiques",
     "ir": "mc"
    },
    {
     "t": "Isoecoica a la grasa y compresible",
     "ir": "r_l"
    },
    {
     "t": "Ovalada con hilio graso (parece ganglio)",
     "ir": "r_g"
    },
    {
     "t": "Colección con piel engrosada o dolor",
     "ir": "r_a"
    }
   ]
  },
  "mq": {
   "p": "¿Bordes bien definidos, pared fina y refuerzo posterior?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_qs"
    },
    {
     "t": "No",
     "ir": "mc"
    }
   ]
  },
  "mc": {
   "p": "¿Tiene componente sólido (nódulo en la pared o masa interna)?",
   "ops": [
    {
     "t": "No",
     "ir": "r_qc"
    },
    {
     "t": "Sí",
     "ir": "r_s"
    }
   ]
  },
  "ms": {
   "p": "¿Cuál es su forma y orientación?",
   "ops": [
    {
     "t": "Ovalada, paralela a la piel",
     "ir": "ms2"
    },
    {
     "t": "Redonda",
     "ir": "ms2"
    },
    {
     "t": "Irregular o más alta que ancha",
     "ir": "ms3"
    }
   ]
  },
  "ms2": {
   "p": "¿Cómo son los márgenes?",
   "ops": [
    {
     "t": "Circunscritos (bien definidos)",
     "ir": "r_f"
    },
    {
     "t": "Indistintos, angulados o microlobulados",
     "ir": "r_i"
    },
    {
     "t": "Espiculados",
     "ir": "r_s"
    }
   ]
  },
  "ms3": {
   "p": "¿Hay sombra acústica o calcificaciones?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_s"
    },
    {
     "t": "No",
     "ir": "r_i"
    }
   ]
  },
  "r_qs": {
   "dx": "Quiste simple (BI-RADS 2)",
   "txt": "Anecoico, bien definido, pared fina y refuerzo posterior.",
   "crit": [
    "Anecoico",
    "Pared fina",
    "Refuerzo acústico posterior"
   ],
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
  "r_qc": {
   "dx": "Quiste complicado (BI-RADS 2–3)",
   "txt": "Quiste con ecos de bajo nivel, nivel líquido o tabiques finos, sin componente sólido.",
   "crit": [
    "Ecos de bajo nivel o tabiques finos",
    "Sin nódulo mural"
   ],
   "dif": [
    "Con componente sólido pasa a sospechoso"
   ],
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
  "r_f": {
   "dx": "Fibroadenoma probable (BI-RADS 3)",
   "txt": "Nódulo ovalado, paralelo, circunscrito e hipoecoico homogéneo; en general menor de 3 cm.",
   "crit": [
    "Ovalado y paralelo a la piel",
    "Márgenes circunscritos"
   ],
   "dif": [
    "Si crece o cambia sus márgenes, valora biopsia"
   ],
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
  "r_i": {
   "dx": "Nódulo indeterminado (BI-RADS 4A)",
   "txt": "Nódulo sólido con márgenes o forma no típicos de benignidad.",
   "crit": [
    "Márgenes indistintos o microlobulados",
    "O forma irregular sin sombra"
   ],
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
  "r_s": {
   "dx": "Nódulo sospechoso (BI-RADS 4B–5)",
   "txt": "Nódulo sólido con rasgos de malignidad: biopsia.",
   "crit": [
    "Espiculado o más alto que ancho",
    "Sombra acústica o calcificaciones"
   ],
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
  "r_l": {
   "dx": "Lipoma (BI-RADS 2)",
   "txt": "Nódulo isoecoico a la grasa, compresible y bien definido.",
   "crit": [
    "Isoecoico a la grasa",
    "Compresible"
   ],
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
  "r_g": {
   "dx": "Ganglio intramamario (BI-RADS 2)",
   "txt": "Nódulo ovalado con hilio graso y corteza fina, a menudo en el cuadrante superoexterno.",
   "crit": [
    "Hilio graso",
    "Corteza fina"
   ],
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
  "r_a": {
   "dx": "Colección inflamatoria: absceso o mastitis",
   "txt": "Colección con piel engrosada, edema y signos inflamatorios.",
   "crit": [
    "Colección hipoecoica heterogénea",
    "Piel engrosada y dolor"
   ],
   "dif": [
    "Sin colección definida: mastitis sin absceso"
   ],
   "aplicar": {
    "est": "mama",
    "les": [
     "m{lado}",
     "Colección / absceso"
    ]
   }
  }
 }
});
