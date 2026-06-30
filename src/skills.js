const SKILLS = [
  {
    id: "audit-energetico",
    name: "Auditoría Energética",
    category: "Diagnóstico",
    description: "Evaluación detallada del consumo energético de instalaciones industriales y comerciales.",
    tags: ["auditoria", "diagnostico", "consumo", "medicion"],
  },
  {
    id: "iluminacion-led",
    name: "Reconversión a Iluminación LED",
    category: "Iluminación",
    description: "Sustitución de sistemas de iluminación convencional por tecnología LED de alta eficiencia.",
    tags: ["led", "iluminacion", "ahorro", "retrofit"],
  },
  {
    id: "solar-fotovoltaico",
    name: "Sistemas Fotovoltaicos",
    category: "Energía Renovable",
    description: "Diseño e instalación de sistemas de generación solar fotovoltaica para autoconsumo.",
    tags: ["solar", "fotovoltaico", "renovable", "paneles"],
  },
  {
    id: "hvac-optimizacion",
    name: "Optimización HVAC",
    category: "Climatización",
    description: "Mejora de sistemas de calefacción, ventilación y aire acondicionado para reducir consumo.",
    tags: ["hvac", "climatizacion", "calefaccion", "ventilacion", "aire acondicionado"],
  },
  {
    id: "variadores-frecuencia",
    name: "Variadores de Frecuencia",
    category: "Motores",
    description: "Instalación de variadores de velocidad en motores eléctricos para optimizar el consumo.",
    tags: ["variadores", "motores", "frecuencia", "vfd", "eficiencia"],
  },
  {
    id: "gestion-energia",
    name: "Sistema de Gestión Energética",
    category: "Gestión",
    description: "Implementación de SGE bajo norma ISO 50001 para control continuo del desempeño energético.",
    tags: ["sge", "iso50001", "gestion", "monitoreo", "kpi"],
  },
  {
    id: "cogeneracion",
    name: "Cogeneración CHP",
    category: "Generación",
    description: "Sistemas de producción simultánea de calor y electricidad para alta eficiencia global.",
    tags: ["cogeneracion", "chp", "calor", "electricidad", "generacion"],
  },
  {
    id: "aislacion-termica",
    name: "Aislación Térmica Industrial",
    category: "Térmico",
    description: "Proyectos de aislación de tuberías, tanques y equipos para reducir pérdidas de calor.",
    tags: ["aislacion", "termico", "tuberias", "perdidas", "calor"],
  },
  {
    id: "eficiencia-calderas",
    name: "Eficiencia en Calderas",
    category: "Generación Térmica",
    description: "Optimización y retrofit de calderas industriales para mejorar su rendimiento.",
    tags: ["calderas", "vapor", "combustion", "rendimiento", "retrofit"],
  },
  {
    id: "monitoreo-submedicion",
    name: "Monitoreo y Submedición",
    category: "Medición",
    description: "Instalación de sistemas de submedición energética para identificar oportunidades de ahorro.",
    tags: ["monitoreo", "submedicion", "medidores", "datos", "iot"],
  },
];

function normalize(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function search(query) {
  if (!query || query.trim() === "") {
    return SKILLS;
  }

  const terms = normalize(query.trim()).split(/\s+/);

  return SKILLS.filter((skill) => {
    const haystack = normalize(
      [skill.name, skill.description, skill.category, ...skill.tags].join(" ")
    );

    return terms.every((term) => haystack.includes(term));
  });
}

module.exports = { search, SKILLS };
