/* Andy IA · árbol: Esteatosis hepática: grado. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "hepatica_esteatosis",
 "titulo": "Esteatosis hepática: grado",
 "icono": "🫀",
 "area": "Abdomen",
 "claves": "higado esteatosis grado graso",
 "nodos": {
  "inicio": {
   "p": "¿Cómo se ve el hígado comparado con el riñón?",
   "ops": [
    {
     "t": "Igual (ecogenicidad normal)",
     "ir": "r0"
    },
    {
     "t": "Un poco más brillante; vasos y diafragma se ven bien",
     "ir": "r1"
    },
    {
     "t": "Más brillante; vasos y diafragma se ven menos",
     "ir": "r2"
    },
    {
     "t": "Muy brillante, con atenuación posterior y mala visión de vasos y diafragma",
     "ir": "r3"
    }
   ]
  },
  "r0": {
   "dx": "Hígado normal",
   "txt": "Hígado normal, sin esteatosis."
  },
  "r1": {
   "dx": "Esteatosis Grado I",
   "txt": "Aumento leve de la ecogenicidad, con vasos portales y diafragma bien visibles.",
   "aplicar": {
    "est": [
     "abdominal",
     "abdomen_trauma"
    ],
    "sel": {
     "id": "esteatosis_g",
     "op": "Grado I"
    }
   }
  },
  "r2": {
   "dx": "Esteatosis Grado II",
   "txt": "Aumento moderado, con menor visualización de vasos y diafragma.",
   "aplicar": {
    "est": [
     "abdominal",
     "abdomen_trauma"
    ],
    "sel": {
     "id": "esteatosis_g",
     "op": "Grado II"
    }
   }
  },
  "r3": {
   "dx": "Esteatosis Grado III",
   "txt": "Aumento marcado, con atenuación posterior y mala visualización de vasos y diafragma.",
   "aplicar": {
    "est": [
     "abdominal",
     "abdomen_trauma"
    ],
    "sel": {
     "id": "esteatosis_g",
     "op": "Grado III"
    }
   }
  }
 }
});
