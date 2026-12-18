/* Andy IA · árbol: Lesión de tendón. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "tendon_lesion",
 "titulo": "Lesión de tendón",
 "icono": "💪",
 "area": "Músculo-esquelético",
 "claves": "tendon rotura tendinopatia calcificante tenosinovitis hombro",
 "nodos": {
  "inicio": {
   "p": "¿Qué ves en el tendón?",
   "ops": [
    {
     "t": "Engrosado e hipoecoico, con hiperemia",
     "ir": "r_td"
    },
    {
     "t": "Defecto hipoecoico parcial, sin separación de cabos",
     "ir": "r_rp"
    },
    {
     "t": "Solución de continuidad completa con retracción de cabos",
     "ir": "r_rc"
    },
    {
     "t": "Foco hiperecogénico con sombra dentro del tendón",
     "ir": "r_ca"
    },
    {
     "t": "Líquido en la vaina con engrosamiento sinovial",
     "ir": "r_tn"
    }
   ]
  },
  "r_td": {
   "dx": "Tendinopatía",
   "txt": "Tendón engrosado, hipoecoico, con pérdida del patrón fibrilar e hipervascularización.",
   "crit": [
    "Engrosado e hipoecoico",
    "Hiperemia"
   ],
   "dif": [
    "Rotura: hay defecto o solución de continuidad"
   ],
   "aplicar": {
    "est": "musculoesqueletico",
    "hall": "tendinopatia"
   }
  },
  "r_rp": {
   "dx": "Rotura parcial",
   "txt": "Defecto hipoecoico parcial sin retracción.",
   "crit": [
    "Defecto parcial",
    "Cabos sin separar"
   ],
   "aplicar": {
    "est": "musculoesqueletico",
    "hall": "rotura_p"
   }
  },
  "r_rc": {
   "dx": "Rotura completa",
   "txt": "Solución de continuidad completa con retracción de cabos.",
   "crit": [
    "Discontinuidad completa",
    "Cabos retraídos"
   ],
   "aplicar": {
    "est": "musculoesqueletico",
    "hall": "rotura_c"
   }
  },
  "r_ca": {
   "dx": "Tendinitis calcificante",
   "txt": "Foco hiperecogénico con sombra acústica dentro del tendón.",
   "crit": [
    "Foco con sombra"
   ],
   "aplicar": {
    "est": "musculoesqueletico",
    "hall": "calc_tend"
   }
  },
  "r_tn": {
   "dx": "Tenosinovitis",
   "txt": "Líquido en la vaina con engrosamiento sinovial e hiperemia.",
   "crit": [
    "Líquido en la vaina",
    "Sinovitis"
   ],
   "aplicar": {
    "est": "musculoesqueletico",
    "hall": "tenosinovitis"
   }
  }
 }
});
