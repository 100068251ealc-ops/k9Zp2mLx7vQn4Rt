/* Andy IA · árbol: Placenta: grado de maduración (Grannum). Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "placenta_grannum",
 "titulo": "Placenta: grado de maduración (Grannum)",
 "icono": "🤰",
 "area": "Obstetricia",
 "claves": "placenta grannum maduracion grado",
 "nodos": {
  "inicio": {
   "p": "¿Cómo se ve la placenta?",
   "ops": [
    {
     "t": "Placa coriónica lisa y parénquima homogéneo",
     "ir": "r0"
    },
    {
     "t": "Pequeñas indentaciones de la placa y calcificaciones dispersas",
     "ir": "r1"
    },
    {
     "t": "Indentaciones que entran en el parénquima sin llegar a la placa basal",
     "ir": "r2"
    },
    {
     "t": "Indentaciones que llegan a la placa basal, con calcificaciones agrupadas",
     "ir": "r3"
    }
   ]
  },
  "r0": {
   "dx": "Placenta grado 0 (Grannum)",
   "txt": "Placa lisa, parénquima homogéneo."
  },
  "r1": {
   "dx": "Placenta grado 1 (Grannum)",
   "txt": "Indentaciones sutiles y pequeñas calcificaciones dispersas."
  },
  "r2": {
   "dx": "Placenta grado 2 (Grannum)",
   "txt": "Indentaciones hacia el parénquima, sin llegar a la placa basal."
  },
  "r3": {
   "dx": "Placenta grado 3 (Grannum)",
   "txt": "Indentaciones hasta la placa basal y calcificaciones agrupadas."
  }
 }
});
