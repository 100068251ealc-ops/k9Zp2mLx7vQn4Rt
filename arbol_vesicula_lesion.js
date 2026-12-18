/* Andy IA · árbol: Vesícula: cálculo, pólipo o barro. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "vesicula_lesion",
 "titulo": "Vesícula: cálculo, pólipo o barro",
 "icono": "🍐",
 "area": "Abdomen",
 "claves": "vesicula calculo polipo barro colecistitis",
 "nodos": {
  "inicio": {
   "p": "¿Qué ves dentro de la vesícula?",
   "ops": [
    {
     "t": "Imagen ecogénica con sombra, que se mueve al cambiar de posición",
     "ir": "r_c"
    },
    {
     "t": "Imagen ecogénica fija a la pared, sin sombra",
     "ir": "r_p"
    },
    {
     "t": "Material ecogénico sin sombra que se acumula en declive",
     "ir": "r_b"
    },
    {
     "t": "Pared engrosada con dolor al presionar (Murphy)",
     "ir": "r_o"
    }
   ]
  },
  "r_c": {
   "dx": "Cálculo (colelitiasis)",
   "txt": "Imagen ecogénica con sombra acústica posterior que cambia con la posición.",
   "crit": [
    "Ecogénica con sombra",
    "Móvil con los cambios de posición"
   ],
   "dif": [
    "Un pólipo no hace sombra y no se mueve"
   ],
   "aplicar": {
    "est": [
     "abdominal",
     "abdomen_trauma"
    ],
    "les": [
     "ves",
     "Cálculo"
    ]
   }
  },
  "r_p": {
   "dx": "Pólipo vesicular",
   "txt": "Imagen ecogénica adherida a la pared, sin sombra y sin movilidad.",
   "crit": [
    "Fija a la pared",
    "Sin sombra acústica"
   ],
   "dif": [
    "Mayor de 10 mm: valora cirugía",
    "Un cálculo adherido sí hace sombra"
   ],
   "aplicar": {
    "est": [
     "abdominal",
     "abdomen_trauma"
    ],
    "les": [
     "ves",
     "Pólipo"
    ]
   }
  },
  "r_b": {
   "dx": "Barro biliar",
   "txt": "Material ecogénico sin sombra que se acumula en la parte declive y se mueve lentamente.",
   "crit": [
    "Sin sombra",
    "Nivel en la zona declive"
   ],
   "aplicar": {
    "est": [
     "abdominal",
     "abdomen_trauma"
    ],
    "les": [
     "ves",
     "Barro biliar (foco)"
    ]
   }
  },
  "r_o": {
   "dx": "Sospecha de colecistitis",
   "txt": "Pared engrosada y dolor al presionar: valora cálculo impactado y líquido pericolecístico.",
   "crit": [
    "Pared mayor de 3 mm",
    "Murphy ecográfico positivo"
   ]
  }
 }
});
