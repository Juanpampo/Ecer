const { search } = require("./skills");

function formatResult(skill, index) {
  const lines = [
    `\x1b[36m${index + 1}. ${skill.name}\x1b[0m`,
    `   \x1b[33mCategoría:\x1b[0m ${skill.category}`,
    `   \x1b[33mDescripción:\x1b[0m ${skill.description}`,
    `   \x1b[33mEtiquetas:\x1b[0m ${skill.tags.join(", ")}`,
  ];
  return lines.join("\n");
}

function find(query) {
  const results = search(query);

  if (results.length === 0) {
    console.log(`\x1b[31mNo se encontraron habilidades para: "${query}"\x1b[0m`);
    console.log('Prueba con términos como: solar, led, hvac, motores, calderas');
    process.exit(1);
  }

  const label = query
    ? `\x1b[32m${results.length} resultado(s) para "${query}":\x1b[0m`
    : `\x1b[32m${results.length} habilidades disponibles:\x1b[0m`;

  console.log(label);
  console.log();
  results.forEach((skill, i) => {
    console.log(formatResult(skill, i));
    console.log();
  });
}

module.exports = { find };
