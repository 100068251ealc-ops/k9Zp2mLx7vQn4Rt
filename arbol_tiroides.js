/* Andy IA · árbol: Nódulo tiroideo (coloide, TI-RADS). Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "tiroides",
 "titulo": "Nódulo tiroideo (coloide, TI-RADS)",
 "icono": "🦋",
 "area": "Tiroides",
 "claves": "tiroides nodulo coloide quiste tirads espongiforme",
 "nodos": {
  "inicio": {
   "p": "¿En qué parte de la tiroides está el nódulo?",
   "ops": [
    {
     "t": "Lóbulo derecho",
     "ir": "comp",
     "set": {
      "lobulo": "Lóbulo derecho"
     }
    },
    {
     "t": "Lóbulo izquierdo",
     "ir": "comp",
     "set": {
      "lobulo": "Lóbulo izquierdo"
     }
    },
    {
     "t": "Istmo",
     "ir": "comp",
     "set": {
      "lobulo": "Istmo"
     }
    }
   ]
  },
  "comp": {
   "p": "¿Cómo es su composición?",
   "ops": [
    {
     "t": "Quístico (líquido, anecoico)",
     "ir": "tq"
    },
    {
     "t": "Espongiforme (muchos microquistes agrupados)",
     "ir": "te"
    },
    {
     "t": "Mixto (parte sólida y parte quística)",
     "ir": "tm"
    },
    {
     "t": "Sólido",
     "ir": "ts"
    }
   ]
  },
  "tq": {
   "p": "¿Ves focos ecogénicos pequeños con artefacto en cola de cometa?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_col"
    },
    {
     "t": "No",
     "ir": "tq2"
    }
   ],
   "sig": "tq2",
   "ayuda": "La cola de cometa es una línea brillante que sigue al foco hacia abajo."
  },
  "tq2": {
   "p": "¿Paredes finas, sin componente sólido ni flujo interno?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_qs"
    },
    {
     "t": "No, hay algo sólido o con flujo",
     "ir": "tm"
    }
   ]
  },
  "te": {
   "p": "¿Más del 50% del nódulo son microquistes, sin otros signos de sospecha?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_esp"
    },
    {
     "t": "No",
     "ir": "ts"
    }
   ]
  },
  "tm": {
   "pts": 1,
   "ir": "tm_e"
  },
  "ts": {
   "pts": 2,
   "ir": "ts_e"
  },
  "tm_e": {
   "p": "¿Cómo es la ecogenicidad de la parte sólida?",
   "ops": [
    {
     "t": "Hiper o isoecoica",
     "ir": "t_f",
     "pts": 1,
     "set": {
      "eco": "Nódulo mixto (sólido-quístico)"
     }
    },
    {
     "t": "Hipoecoica",
     "ir": "t_f",
     "pts": 2,
     "set": {
      "eco": "Nódulo mixto (sólido-quístico)"
     }
    },
    {
     "t": "Muy hipoecoica (más oscura que el músculo)",
     "ir": "t_f",
     "pts": 3,
     "set": {
      "eco": "Nódulo mixto (sólido-quístico)"
     }
    }
   ]
  },
  "ts_e": {
   "p": "¿Cómo es la ecogenicidad?",
   "ops": [
    {
     "t": "Hiperecoica",
     "ir": "t_f",
     "pts": 1,
     "set": {
      "eco": "Nódulo sólido hiperecoico"
     }
    },
    {
     "t": "Isoecoica",
     "ir": "t_f",
     "pts": 1,
     "set": {
      "eco": "Nódulo sólido isoecoico"
     }
    },
    {
     "t": "Hipoecoica",
     "ir": "t_f",
     "pts": 2,
     "set": {
      "eco": "Nódulo sólido hipoecoico"
     }
    },
    {
     "t": "Muy hipoecoica (más oscura que el músculo)",
     "ir": "t_f",
     "pts": 3,
     "set": {
      "eco": "Nódulo sólido hipoecoico"
     }
    }
   ]
  },
  "t_f": {
   "p": "¿Cuál es su forma en corte transverso?",
   "ops": [
    {
     "t": "Más ancho que alto",
     "ir": "t_m"
    },
    {
     "t": "Más alto que ancho",
     "ir": "t_m",
     "pts": 3
    }
   ],
   "sig": "t_m"
  },
  "t_m": {
   "p": "¿Cómo son los márgenes?",
   "ops": [
    {
     "t": "Lisos o mal definidos",
     "ir": "t_c"
    },
    {
     "t": "Lobulados o irregulares",
     "ir": "t_c",
     "pts": 2
    },
    {
     "t": "Con extensión fuera de la tiroides",
     "ir": "t_c",
     "pts": 3
    }
   ],
   "sig": "t_c"
  },
  "t_c": {
   "p": "¿Hay focos ecogénicos?",
   "ops": [
    {
     "t": "Ninguno (o cola de cometa grande)",
     "ir": "t_k"
    },
    {
     "t": "Macrocalcificaciones",
     "ir": "t_k",
     "pts": 1
    },
    {
     "t": "Calcificaciones en anillo (periféricas)",
     "ir": "t_k",
     "pts": 2
    },
    {
     "t": "Focos puntiformes (microcalcificaciones)",
     "ir": "t_k",
     "pts": 3,
     "set": {
      "eco": "Nódulo con microcalcificaciones"
     }
    }
   ],
   "sig": "t_k"
  },
  "t_k": {
   "calc": [
    [
     1,
     "r_t1"
    ],
    [
     2,
     "r_t2"
    ],
    [
     3,
     "r_t3"
    ],
    [
     6,
     "r_t4"
    ],
    [
     99,
     "r_t5"
    ]
   ]
  },
  "r_col": {
   "dx": "Quiste coloide (nódulo coloide quístico)",
   "txt": "Nódulo quístico con focos ecogénicos puntiformes y cola de cometa, sin flujo interno: son los cristales de coloide.",
   "crit": [
    "Predominio quístico o anecoico",
    "Focos ecogénicos con cola de cometa",
    "Sin vascularización interna ni microcalcificaciones"
   ],
   "dif": [
    "Microcalcificaciones del carcinoma papilar: sin cola de cometa, dentro de un nódulo sólido hipoecoico"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "Nódulo quístico",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR1 (benigno)"
    }
   }
  },
  "r_qs": {
   "dx": "Nódulo quístico benigno (TR1)",
   "txt": "Nódulo casi totalmente quístico, de paredes finas y sin flujo. Benigno; no requiere PAAF.",
   "crit": [
    "Anecoico, paredes finas",
    "Sin componente sólido ni flujo"
   ],
   "dif": [
    "Descarta un nódulo mixto con componente sólido excéntrico"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "Nódulo quístico",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR1 (benigno)"
    }
   }
  },
  "r_esp": {
   "dx": "Nódulo espongiforme (TR1)",
   "txt": "Más del 50% de microquistes agrupados: patrón espongiforme, benigno.",
   "crit": [
    "Microquistes agrupados",
    "Sin signos de sospecha"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "Nódulo espongiforme",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR1 (benigno)"
    }
   }
  },
  "r_t1": {
   "dx": "ACR TI-RADS 1 (benigno)",
   "txt": "Suma de 0 puntos. Benigno. No requiere PAAF.",
   "crit": [
    "Se calcula con composición, ecogenicidad, forma, márgenes y focos ecogénicos",
    "Puntos acumulados según lo que me indicaste"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "{eco}",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR1 (benigno)"
    }
   }
  },
  "r_t2": {
   "dx": "ACR TI-RADS 2 (no sospechoso)",
   "txt": "Suma de 2 puntos. No sospechoso. No requiere PAAF.",
   "crit": [
    "Se calcula con composición, ecogenicidad, forma, márgenes y focos ecogénicos",
    "Puntos acumulados según lo que me indicaste"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "{eco}",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR2 (no sospechoso)"
    }
   }
  },
  "r_t3": {
   "dx": "ACR TI-RADS 3 (levemente sospechoso)",
   "txt": "Suma de 3 puntos. Levemente sospechoso: PAAF si mide 2,5 cm o más; seguimiento si mide 1,5 cm o más.",
   "crit": [
    "Se calcula con composición, ecogenicidad, forma, márgenes y focos ecogénicos",
    "Puntos acumulados según lo que me indicaste"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "{eco}",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR3 (levemente sospechoso)"
    }
   }
  },
  "r_t4": {
   "dx": "ACR TI-RADS 4 (moderadamente sospechoso)",
   "txt": "Suma de 4 a 6 puntos. Moderadamente sospechoso: PAAF si mide 1,5 cm o más; seguimiento si mide 1 cm o más.",
   "crit": [
    "Se calcula con composición, ecogenicidad, forma, márgenes y focos ecogénicos",
    "Puntos acumulados según lo que me indicaste"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "{eco}",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR4 (moderadamente sospechoso)"
    }
   }
  },
  "r_t5": {
   "dx": "ACR TI-RADS 5 (altamente sospechoso)",
   "txt": "Suma de 7 puntos o más. Altamente sospechoso: PAAF si mide 1 cm o más; seguimiento anual si mide 0,5 cm o más.",
   "crit": [
    "Se calcula con composición, ecogenicidad, forma, márgenes y focos ecogénicos",
    "Puntos acumulados según lo que me indicaste"
   ],
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "{eco}",
     {
      "l": "{lobulo}"
     }
    ],
    "sel": {
     "id": "tirads",
     "op": "TR5 (altamente sospechoso)"
    }
   }
  }
 }
});
