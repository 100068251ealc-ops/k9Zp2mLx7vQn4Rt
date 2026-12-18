/* Andy IA · árbol: Posición del útero. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "utero_posicion",
 "titulo": "Posición del útero",
 "icono": "📍",
 "area": "Útero",
 "claves": "utero posicion anteversion retroversion flexion",
 "nodos": {
  "inicio": {
   "p": "¿Hacia dónde apunta el fondo del útero respecto al cuello?",
   "ops": [
    {
     "t": "Hacia adelante (hacia la vejiga)",
     "ir": "ua"
    },
    {
     "t": "Hacia atrás (hacia el recto)",
     "ir": "ur"
    },
    {
     "t": "Alineado con el eje de la vagina",
     "ir": "r_mes"
    },
    {
     "t": "Hacia un lado",
     "ir": "r_lat"
    }
   ]
  },
  "ua": {
   "p": "¿El cuerpo está doblado (en ángulo) sobre el cuello?",
   "ops": [
    {
     "t": "No, solo inclinado",
     "ir": "r_av"
    },
    {
     "t": "Sí, doblado",
     "ir": "r_af"
    }
   ]
  },
  "ur": {
   "p": "¿El cuerpo está doblado (en ángulo) sobre el cuello?",
   "ops": [
    {
     "t": "No, solo inclinado",
     "ir": "r_rv"
    },
    {
     "t": "Sí, doblado",
     "ir": "r_rf"
    }
   ]
  },
  "r_av": {
   "dx": "Anteversión",
   "txt": "Útero inclinado hacia adelante, sin ángulo. Es la posición más frecuente y se considera normal.",
   "crit": [
    "Fondo hacia la vejiga",
    "Sin ángulo entre cuerpo y cuello"
   ]
  },
  "r_af": {
   "dx": "Anteflexión (anteversoflexión)",
   "txt": "Útero inclinado y doblado hacia adelante. Variante normal.",
   "crit": [
    "Fondo hacia la vejiga",
    "Ángulo cuerpo-cuello abierto hacia adelante"
   ]
  },
  "r_rv": {
   "dx": "Retroversión",
   "txt": "Útero inclinado hacia atrás, sin ángulo. Variante de la normalidad en muchas mujeres.",
   "crit": [
    "Fondo hacia el recto",
    "Sin ángulo entre cuerpo y cuello"
   ],
   "dif": [
    "Si no se corrige con la vejiga llena, valora adherencias o endometriosis"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "hall": {
     "pelvica_fem": "retro_sp",
     "transvaginal": "retro"
    }
   }
  },
  "r_rf": {
   "dx": "Retroflexión (retroversoflexión)",
   "txt": "Útero inclinado y doblado hacia atrás.",
   "crit": [
    "Fondo hacia el recto",
    "Ángulo cuerpo-cuello abierto hacia atrás"
   ],
   "dif": [
    "Valora adherencias o endometriosis si es fija"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "hall": {
     "pelvica_fem": "retro_sp",
     "transvaginal": "retro"
    }
   }
  },
  "r_mes": {
   "dx": "Posición intermedia (mesoversión)",
   "txt": "Útero en el eje de la vagina, ni hacia adelante ni hacia atrás."
  },
  "r_lat": {
   "dx": "Lateroversión",
   "txt": "Útero desviado hacia un lado. Considera masas anexiales o adherencias que lo desplacen."
  }
 }
});
