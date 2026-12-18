/* Andy IA · árbol: Escroto y testículo. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "testiculo_escroto",
 "titulo": "Escroto y testículo",
 "icono": "🔎",
 "area": "Testículo",
 "claves": "testiculo escroto hidrocele varicocele torsion epididimitis",
 "nodos": {
  "inicio": {
   "p": "¿De qué lado es?",
   "ops": [
    {
     "t": "Derecho",
     "ir": "t1",
     "set": {
      "lado": "d"
     }
    },
    {
     "t": "Izquierdo",
     "ir": "t1",
     "set": {
      "lado": "i"
     }
    }
   ]
  },
  "t1": {
   "p": "¿Dónde está el hallazgo?",
   "ops": [
    {
     "t": "Dentro del testículo",
     "ir": "ti"
    },
    {
     "t": "En el epidídimo",
     "ir": "te"
    },
    {
     "t": "Líquido alrededor del testículo",
     "ir": "tl"
    },
    {
     "t": "Venas dilatadas (plexo pampiniforme)",
     "ir": "tv"
    },
    {
     "t": "Testículo doloroso con alteración del flujo",
     "ir": "tt"
    }
   ]
  },
  "ti": {
   "p": "¿Cómo es?",
   "ops": [
    {
     "t": "Sólido hipoecoico, con flujo",
     "ir": "r_m"
    },
    {
     "t": "Quístico anecoico de pared fina",
     "ir": "r_q"
    },
    {
     "t": "Múltiples focos ecogénicos puntiformes sin sombra",
     "ir": "r_mi"
    }
   ]
  },
  "te": {
   "p": "¿Cómo es el epidídimo?",
   "ops": [
    {
     "t": "Aumentado, hipoecoico e hipervascular",
     "ir": "r_e"
    },
    {
     "t": "Imagen quística anecoica",
     "ir": "r_qe"
    }
   ]
  },
  "tl": {
   "p": "¿Cómo es el líquido?",
   "ops": [
    {
     "t": "Anecoico y homogéneo",
     "ir": "r_h"
    },
    {
     "t": "Con ecos o septos y pared engrosada",
     "ir": "r_he"
    }
   ]
  },
  "tv": {
   "p": "¿Hay venas dilatadas con reflujo al hacer Valsalva?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_v"
    },
    {
     "t": "No",
     "ir": "r_nv"
    }
   ]
  },
  "tt": {
   "p": "¿Cómo es el flujo Doppler del testículo?",
   "ops": [
    {
     "t": "Ausente o muy disminuido, cordón en espiral",
     "ir": "r_t"
    },
    {
     "t": "Aumentado (hiperemia) con epidídimo engrosado",
     "ir": "r_e"
    }
   ]
  },
  "r_m": {
   "dx": "Masa intratesticular sólida",
   "txt": "Lesión sólida hipoecoica intratesticular con flujo: se considera sospechosa hasta demostrar lo contrario.",
   "crit": [
    "Sólida e hipoecoica",
    "Con vascularización interna"
   ],
   "dif": [
    "Los quistes son anecoicos y sin flujo"
   ],
   "aplicar": {
    "est": "testicular",
    "les": [
     "t{lado}",
     "Nódulo sólido hipoecoico"
    ]
   }
  },
  "r_q": {
   "dx": "Quiste intratesticular",
   "txt": "Imagen anecoica de pared fina, sin flujo interno.",
   "crit": [
    "Anecoica",
    "Pared fina"
   ],
   "aplicar": {
    "est": "testicular",
    "les": [
     "t{lado}",
     "Quiste"
    ]
   }
  },
  "r_mi": {
   "dx": "Microlitiasis testicular",
   "txt": "Múltiples focos ecogénicos puntiformes sin sombra (cielo estrellado).",
   "crit": [
    "Focos puntiformes",
    "Sin sombra acústica"
   ],
   "dif": [
    "Se sugiere seguimiento"
   ],
   "aplicar": {
    "est": "testicular",
    "hall": "microlit_{lado}"
   }
  },
  "r_e": {
   "dx": "Epididimitis / orquitis",
   "txt": "Epidídimo aumentado, hipoecoico e hipervascular, con posible engrosamiento escrotal.",
   "crit": [
    "Aumento del tamaño",
    "Hiperemia al Doppler"
   ],
   "dif": [
    "Torsión: el flujo está ausente o disminuido"
   ],
   "aplicar": {
    "est": "testicular",
    "hall": "epid_{lado}"
   }
  },
  "r_qe": {
   "dx": "Quiste de epidídimo",
   "txt": "Imagen anecoica en el epidídimo con testículo normal.",
   "crit": [
    "Anecoica",
    "Dependiente del epidídimo"
   ],
   "aplicar": {
    "est": "testicular",
    "les": [
     "t{lado}",
     "Quiste de epidídimo"
    ]
   }
  },
  "r_h": {
   "dx": "Hidrocele",
   "txt": "Líquido anecoico y homogéneo rodeando el testículo.",
   "crit": [
    "Líquido anecoico",
    "Testículo normal"
   ],
   "aplicar": {
    "est": "testicular",
    "hall": "hidro_{lado}"
   }
  },
  "r_he": {
   "dx": "Hematocele",
   "txt": "Colección con ecos, septos y engrosamiento de pared, sobre todo tras un trauma o una infección.",
   "crit": [
    "Ecos y septos",
    "Pared engrosada"
   ],
   "aplicar": {
    "est": "testicular",
    "hall": "hematocele"
   }
  },
  "r_v": {
   "dx": "Varicocele",
   "txt": "Plexo pampiniforme dilatado con reflujo en Valsalva.",
   "crit": [
    "Venas dilatadas",
    "Reflujo con Valsalva"
   ],
   "aplicar": {
    "est": "testicular",
    "hall": "vcele_{lado}"
   }
  },
  "r_nv": {
   "dx": "Sin varicocele",
   "txt": "Venas de calibre normal y sin reflujo."
  },
  "r_t": {
   "dx": "Sospecha de torsión testicular",
   "txt": "Flujo ausente o disminuido con cordón en espiral. Es una urgencia quirúrgica.",
   "crit": [
    "Flujo ausente o disminuido",
    "Cordón espermático en espiral"
   ],
   "dif": [
    "Epididimitis: aumento del flujo"
   ],
   "aplicar": {
    "est": "testicular",
    "hall": "torsion_{lado}"
   }
  }
 }
});
