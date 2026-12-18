/* Andy IA · árbol: Hidronefrosis: grado (SFU). Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "hidronefrosis_sfu",
 "titulo": "Hidronefrosis: grado (SFU)",
 "icono": "💧",
 "area": "Riñón",
 "claves": "rinon hidronefrosis dilatacion sfu grado",
 "nodos": {
  "inicio": {
   "p": "¿Cómo es la dilatación del sistema colector?",
   "ops": [
    {
     "t": "Solo la pelvis renal",
     "ir": "r1"
    },
    {
     "t": "Pelvis y algunos cálices",
     "ir": "r2"
    },
    {
     "t": "Pelvis y todos los cálices, con parénquima normal",
     "ir": "r3"
    },
    {
     "t": "Con adelgazamiento del parénquima",
     "ir": "r4"
    }
   ]
  },
  "r1": {
   "dx": "Hidronefrosis grado 1 (SFU)",
   "txt": "Dilatación solo de la pelvis renal."
  },
  "r2": {
   "dx": "Hidronefrosis grado 2 (SFU)",
   "txt": "Pelvis y algunos cálices dilatados."
  },
  "r3": {
   "dx": "Hidronefrosis grado 3 (SFU)",
   "txt": "Pelvis y todos los cálices dilatados, con parénquima normal."
  },
  "r4": {
   "dx": "Hidronefrosis grado 4 (SFU)",
   "txt": "Igual que el grado 3, con adelgazamiento del parénquima."
  }
 }
});
