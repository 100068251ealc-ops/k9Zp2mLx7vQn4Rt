/* Andy IA · árbol: Mioma: clasificación FIGO. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "utero_figo",
 "titulo": "Mioma: clasificación FIGO",
 "icono": "🌸",
 "area": "Útero",
 "claves": "utero mioma figo fibroma submucoso intramural subseroso",
 "nodos": {
  "inicio": {
   "p": "¿Dónde está el mioma respecto a las capas del útero?",
   "ops": [
    {
     "t": "Dentro de la cavidad (submucoso)",
     "ir": "sm"
    },
    {
     "t": "En el espesor del miometrio (intramural)",
     "ir": "im"
    },
    {
     "t": "Hacia la superficie externa (subseroso)",
     "ir": "ss"
    },
    {
     "t": "Cuello, ligamento ancho u otro sitio",
     "ir": "r8"
    }
   ],
   "svg": "figo"
  },
  "sm": {
   "p": "¿Cuánta parte del mioma está dentro del miometrio?",
   "ops": [
    {
     "t": "Ninguna: pediculado dentro de la cavidad",
     "ir": "r0"
    },
    {
     "t": "Menos del 50%",
     "ir": "r1"
    },
    {
     "t": "El 50% o más",
     "ir": "r2"
    }
   ],
   "svg": "figo"
  },
  "im": {
   "p": "¿Toca algún borde?",
   "ops": [
    {
     "t": "Toca el endometrio, sin llegar a la serosa",
     "ir": "r3"
    },
    {
     "t": "No toca ni endometrio ni serosa",
     "ir": "r4"
    },
    {
     "t": "Toca la serosa (50% o más intramural)",
     "ir": "r5"
    }
   ],
   "svg": "figo"
  },
  "ss": {
   "p": "¿Cómo se inserta?",
   "ops": [
    {
     "t": "El 50% o más dentro del miometrio",
     "ir": "r5"
    },
    {
     "t": "Menos del 50% dentro del miometrio",
     "ir": "r6"
    },
    {
     "t": "Con pedículo",
     "ir": "r7"
    }
   ],
   "svg": "figo"
  },
  "r0": {
   "dx": "Mioma FIGO 0",
   "txt": "Submucoso pediculado, totalmente intracavitario.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma submucoso",
     {
      "u": "FIGO 0"
     }
    ]
   },
   "svg": "figo",
   "res": 0
  },
  "r1": {
   "dx": "Mioma FIGO 1",
   "txt": "Submucoso con menos del 50% intramural.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma submucoso",
     {
      "u": "FIGO 1"
     }
    ]
   },
   "svg": "figo",
   "res": 1
  },
  "r2": {
   "dx": "Mioma FIGO 2",
   "txt": "Submucoso con 50% o más intramural.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma submucoso",
     {
      "u": "FIGO 2"
     }
    ]
   },
   "svg": "figo",
   "res": 2
  },
  "r3": {
   "dx": "Mioma FIGO 3",
   "txt": "Intramural en contacto con el endometrio.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma intramural",
     {
      "u": "FIGO 3"
     }
    ]
   },
   "svg": "figo",
   "res": 3
  },
  "r4": {
   "dx": "Mioma FIGO 4",
   "txt": "Intramural, sin tocar endometrio ni serosa.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma intramural",
     {
      "u": "FIGO 4"
     }
    ]
   },
   "svg": "figo",
   "res": 4
  },
  "r5": {
   "dx": "Mioma FIGO 5",
   "txt": "Subseroso con 50% o más intramural.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma subseroso",
     {
      "u": "FIGO 5"
     }
    ]
   },
   "svg": "figo",
   "res": 5
  },
  "r6": {
   "dx": "Mioma FIGO 6",
   "txt": "Subseroso con menos del 50% intramural.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma subseroso",
     {
      "u": "FIGO 6"
     }
    ]
   },
   "svg": "figo",
   "res": 6
  },
  "r7": {
   "dx": "Mioma FIGO 7",
   "txt": "Subseroso pediculado.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma pediculado",
     {
      "u": "FIGO 7"
     }
    ]
   },
   "svg": "figo",
   "res": 7
  },
  "r8": {
   "dx": "Mioma FIGO 8",
   "txt": "Otras localizaciones: cervical, ligamento ancho o parasitario.",
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ute",
     "Mioma subseroso",
     {
      "u": "FIGO 8"
     }
    ]
   },
   "svg": "figo",
   "res": 8
  }
 },
 "svgs": {
  "figo": "<svg viewBox=\"0 0 360 670\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui,Arial,sans-serif\"><text x=\"180\" y=\"22\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#334155\">Clasificación FIGO de los miomas</text><path d=\"M180 40 C90 40 50 110 70 180 C85 230 130 250 150 290 L150 335 L210 335 L210 290 C230 250 275 230 290 180 C310 110 270 40 180 40 Z\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"3\"/><path d=\"M180 85 C130 90 105 130 125 175 C140 205 165 225 180 255 C195 225 220 205 235 175 C255 130 230 90 180 85 Z\" fill=\"#9f1239\" opacity=\".85\"/><path d=\"M180 252 L180 335\" stroke=\"#9f1239\" stroke-width=\"5\" opacity=\".7\"/><line x1=\"270\" y1=\"68\" x2=\"297\" y2=\"48\" stroke=\"#db2777\" stroke-width=\"4\"/><g data-n=\"0\"><circle cx=\"182\" cy=\"158\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"182\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">0</text></g><g data-n=\"1\"><circle cx=\"250\" cy=\"128\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"250\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">1</text></g><g data-n=\"2\"><circle cx=\"106\" cy=\"150\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"106\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">2</text></g><g data-n=\"3\"><circle cx=\"254\" cy=\"196\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"254\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">3</text></g><g data-n=\"4\"><circle cx=\"106\" cy=\"204\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"106\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">4</text></g><g data-n=\"5\"><circle cx=\"98\" cy=\"88\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"98\" y=\"93\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">5</text></g><g data-n=\"6\"><circle cx=\"54\" cy=\"132\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"54\" y=\"137\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">6</text></g><g data-n=\"7\"><circle cx=\"306\" cy=\"40\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"306\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">7</text></g><g data-n=\"8\"><circle cx=\"208\" cy=\"308\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"208\" y=\"313\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">8</text></g><g data-n=\"8\"><circle cx=\"322\" cy=\"292\" r=\"13\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"322\" y=\"297\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">8</text></g><g data-n=\"0\"><rect class=\"lb\" x=\"8\" y=\"358\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"372\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"377\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">0</text><text x=\"46\" y=\"377\" font-size=\"12.5\" fill=\"#1e293b\">Intracavitario (pediculado)</text></g><g data-n=\"1\"><rect class=\"lb\" x=\"8\" y=\"390\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"404\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"409\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">1</text><text x=\"46\" y=\"409\" font-size=\"12.5\" fill=\"#1e293b\">Submucoso, menos del 50% intramural</text></g><g data-n=\"2\"><rect class=\"lb\" x=\"8\" y=\"422\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"436\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"441\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">2</text><text x=\"46\" y=\"441\" font-size=\"12.5\" fill=\"#1e293b\">Submucoso, 50% o más intramural</text></g><g data-n=\"3\"><rect class=\"lb\" x=\"8\" y=\"454\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"468\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"473\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">3</text><text x=\"46\" y=\"473\" font-size=\"12.5\" fill=\"#1e293b\">Intramural, en contacto con el endometrio</text></g><g data-n=\"4\"><rect class=\"lb\" x=\"8\" y=\"486\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"500\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"505\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">4</text><text x=\"46\" y=\"505\" font-size=\"12.5\" fill=\"#1e293b\">Intramural</text></g><g data-n=\"5\"><rect class=\"lb\" x=\"8\" y=\"518\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"532\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"537\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">5</text><text x=\"46\" y=\"537\" font-size=\"12.5\" fill=\"#1e293b\">Subseroso, 50% o más intramural</text></g><g data-n=\"6\"><rect class=\"lb\" x=\"8\" y=\"550\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"564\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"569\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">6</text><text x=\"46\" y=\"569\" font-size=\"12.5\" fill=\"#1e293b\">Subseroso, menos del 50% intramural</text></g><g data-n=\"7\"><rect class=\"lb\" x=\"8\" y=\"582\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"596\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"601\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">7</text><text x=\"46\" y=\"601\" font-size=\"12.5\" fill=\"#1e293b\">Subseroso pediculado</text></g><g data-n=\"8\"><rect class=\"lb\" x=\"8\" y=\"614\" width=\"344\" height=\"28\" rx=\"9\" fill=\"#f1f5f9\"/><circle cx=\"26\" cy=\"628\" r=\"11\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"26\" y=\"633\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">8</text><text x=\"46\" y=\"633\" font-size=\"12.5\" fill=\"#1e293b\">Cervical o parasitario</text></g></svg>"
 }
});
