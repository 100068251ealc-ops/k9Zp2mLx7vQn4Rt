/* Andy IA · árbol: Doppler venoso: trombosis y reflujo. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "venoso_trombosis",
 "titulo": "Doppler venoso: trombosis y reflujo",
 "icono": "🩸",
 "area": "Doppler",
 "claves": "doppler venoso trombosis tvp safena varices reflujo",
 "nodos": {
  "inicio": {
   "p": "¿Qué quieres aclarar?",
   "ops": [
    {
     "t": "Sospecha de trombosis",
     "ir": "tt"
    },
    {
     "t": "Reflujo o várices",
     "ir": "tr"
    }
   ]
  },
  "tt": {
   "p": "¿Se comprime la vena con el transductor?",
   "ops": [
    {
     "t": "Sí, se colapsa por completo",
     "ir": "r_ok"
    },
    {
     "t": "Se comprime parcialmente",
     "ir": "r_pa"
    },
    {
     "t": "No se comprime",
     "ir": "t1"
    }
   ]
  },
  "t1": {
   "p": "¿Cómo es el material dentro de la vena?",
   "ops": [
    {
     "t": "Hipoecoico, vena dilatada y sin flujo",
     "ir": "r_ag"
    },
    {
     "t": "Ecogénico, vena de menor calibre con paredes engrosadas y flujo parcial",
     "ir": "r_cr"
    }
   ]
  },
  "tr": {
   "p": "¿Dónde hay reflujo mayor de 0,5 segundos?",
   "ops": [
    {
     "t": "Safena magna",
     "ir": "r_im"
    },
    {
     "t": "Safena parva",
     "ir": "r_ip"
    },
    {
     "t": "Venas tributarias dilatadas y tortuosas",
     "ir": "r_va"
    }
   ]
  },
  "r_ok": {
   "dx": "Vena permeable",
   "txt": "Se comprime por completo y tiene flujo: no hay trombosis."
  },
  "r_pa": {
   "dx": "Trombo parcial no oclusivo",
   "txt": "Compresibilidad parcial con defecto de llenado al Doppler.",
   "crit": [
    "Compresión parcial",
    "Defecto de llenado"
   ],
   "aplicar": {
    "est": "doppler_venoso",
    "hall": "tvp_ext"
   }
  },
  "r_ag": {
   "dx": "Trombosis venosa profunda aguda",
   "txt": "Vena distendida, no compresible, con material hipoecoico y sin flujo.",
   "crit": [
    "No compresible",
    "Hipoecoico y dilatada",
    "Sin flujo"
   ],
   "dif": [
    "Crónica: vena de menor calibre, paredes engrosadas y material ecogénico"
   ],
   "aplicar": {
    "est": "doppler_venoso",
    "hall": "tvp_ag"
   }
  },
  "r_cr": {
   "dx": "Trombosis crónica / postrombótica",
   "txt": "Vena de calibre reducido con paredes engrosadas, material ecogénico y recanalización parcial.",
   "crit": [
    "Paredes engrosadas",
    "Material ecogénico adherido"
   ],
   "aplicar": {
    "est": "doppler_venoso",
    "hall": "tvp_cr"
   }
  },
  "r_im": {
   "dx": "Insuficiencia de la safena magna",
   "txt": "Safena dilatada con reflujo patológico.",
   "crit": [
    "Reflujo mayor de 0,5 s"
   ],
   "aplicar": {
    "est": "doppler_venoso",
    "hall": "insuf_magna"
   }
  },
  "r_ip": {
   "dx": "Insuficiencia de la safena parva",
   "txt": "Safena parva dilatada con reflujo patológico.",
   "crit": [
    "Reflujo mayor de 0,5 s"
   ],
   "aplicar": {
    "est": "doppler_venoso",
    "hall": "insuf_parva"
   }
  },
  "r_va": {
   "dx": "Várices tributarias",
   "txt": "Venas tributarias dilatadas y tortuosas con reflujo.",
   "crit": [
    "Dilatadas y tortuosas"
   ],
   "aplicar": {
    "est": "doppler_venoso",
    "hall": "varices"
   }
  }
 }
});
