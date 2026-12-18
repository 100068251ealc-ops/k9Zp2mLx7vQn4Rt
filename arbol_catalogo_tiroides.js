/* Catálogo ANDY · Tiroides · ACR TI-RADS (2017). Reglas editables; cada entidad lleva su referencia. Estado de validación: se marca en la Biblioteca. */
registrarModulo({
 "id": "tiroides",
 "nombre": "Tiroides",
 "icono": "🦋",
 "version": "ACR TI-RADS (2017)",
 "minimo": 3,
 "estudio": "tiroides",
 "campos": [
  {
   "id": "lobulo",
   "etq": "Ubicación",
   "tipo": "sel",
   "req": false,
   "ops": [
    "Lóbulo derecho",
    "Lóbulo izquierdo",
    "Istmo"
   ],
   "meta": true
  },
  {
   "id": "comp",
   "etq": "Composición",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Quístico o casi totalmente quístico",
    "Espongiforme",
    "Mixto (quístico y sólido)",
    "Sólido o casi totalmente sólido"
   ],
   "pts": [
    0,
    0,
    1,
    2
   ]
  },
  {
   "id": "eco",
   "etq": "Ecogenicidad",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Anecoico",
    "Hiperecoico",
    "Isoecoico",
    "Hipoecoico",
    "Muy hipoecoico"
   ],
   "pts": [
    0,
    1,
    1,
    2,
    3
   ]
  },
  {
   "id": "forma",
   "etq": "Forma (corte transverso)",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Más ancho que alto",
    "Más alto que ancho"
   ],
   "pts": [
    0,
    3
   ]
  },
  {
   "id": "margen",
   "etq": "Márgenes",
   "tipo": "sel",
   "req": true,
   "ops": [
    "Liso",
    "Mal definido",
    "Lobulado o irregular",
    "Extensión extratiroidea"
   ],
   "pts": [
    0,
    0,
    2,
    3
   ]
  },
  {
   "id": "focos",
   "etq": "Focos ecogénicos (todos los que apliquen)",
   "tipo": "multi",
   "req": true,
   "ops": [
    "Ninguno o artefactos en cola de cometa grandes",
    "Macrocalcificaciones",
    "Calcificaciones periféricas (en anillo)",
    "Focos ecogénicos puntiformes"
   ],
   "pts": [
    0,
    1,
    2,
    3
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
   "etq": "Localización (polo, tercio)",
   "tipo": "txt",
   "req": false,
   "meta": true
  }
 ],
 "clasif": {
  "tipo": "tirads",
  "nombre": "ACR TI-RADS",
  "cats": [
   {
    "n": "TR1",
    "min": 0,
    "max": 0,
    "fna": null,
    "seg": null
   },
   {
    "n": "TR2",
    "min": 2,
    "max": 2,
    "fna": null,
    "seg": null
   },
   {
    "n": "TR3",
    "min": 3,
    "max": 3,
    "fna": 25,
    "seg": 15
   },
   {
    "n": "TR4",
    "min": 4,
    "max": 6,
    "fna": 15,
    "seg": 10
   },
   {
    "n": "TR5",
    "min": 7,
    "max": 99,
    "fna": 10,
    "seg": 5
   }
  ],
  "tabla": [
   [
    "TR1 (0 puntos)",
    "Benigno: sin PAAF"
   ],
   [
    "TR2 (2)",
    "No sospechoso: sin PAAF"
   ],
   [
    "TR3 (3)",
    "Levemente sospechoso: PAAF ≥25 mm; seguimiento ≥15 mm"
   ],
   [
    "TR4 (4 a 6)",
    "Moderadamente sospechoso: PAAF ≥15 mm; seguimiento ≥10 mm"
   ],
   [
    "TR5 (7 o más)",
    "Altamente sospechoso: PAAF ≥10 mm; seguimiento ≥5 mm"
   ]
  ]
 },
 "entidades": [
  {
   "id": "col",
   "nombre": "Nódulo coloide quístico",
   "grupo": "benigna",
   "ref": "ACR TI-RADS (2017): composición quística, sin componente sólido",
   "criterios": {
    "comp": [
     "Quístico o casi totalmente quístico"
    ],
    "eco": [
     "Anecoico",
     "Hiperecoico",
     "Isoecoico"
    ],
    "margen": [
     "Liso"
    ],
    "focos": [
     "Ninguno o artefactos en cola de cometa grandes"
    ]
   },
   "rec": "Patrón benigno; correlacionar con la categoría TI-RADS.",
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "Nódulo quístico",
     {
      "l": "{lobulo}"
     }
    ]
   }
  },
  {
   "id": "esp",
   "nombre": "Nódulo espongiforme",
   "grupo": "benigna",
   "ref": "ACR TI-RADS (2017): composición espongiforme",
   "criterios": {
    "comp": [
     "Espongiforme"
    ],
    "margen": [
     "Liso",
     "Mal definido"
    ],
    "forma": [
     "Más ancho que alto"
    ]
   },
   "rec": "Patrón benigno; correlacionar con la categoría TI-RADS.",
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "Nódulo espongiforme",
     {
      "l": "{lobulo}"
     }
    ]
   }
  },
  {
   "id": "sus",
   "nombre": "Nódulo con rasgos de sospecha",
   "grupo": "potencial maligno",
   "ref": "ACR TI-RADS (2017): rasgos que suman puntos de sospecha",
   "alguno": [
    {
     "c": "forma",
     "v": [
      "Más alto que ancho"
     ]
    },
    {
     "c": "margen",
     "v": [
      "Lobulado o irregular",
      "Extensión extratiroidea"
     ]
    },
    {
     "c": "focos",
     "v": [
      "Focos ecogénicos puntiformes"
     ]
    },
    {
     "c": "eco",
     "v": [
      "Muy hipoecoico"
     ]
    }
   ],
   "rec": "Evaluar según la categoría TI-RADS y el tamaño.",
   "aplicar": {
    "est": "tiroides",
    "les": [
     "nod",
     "Nódulo con microcalcificaciones",
     {
      "l": "{lobulo}"
     }
    ]
   }
  }
 ]
});
