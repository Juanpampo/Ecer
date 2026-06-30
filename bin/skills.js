#!/usr/bin/env node
"use strict";

const { find } = require("../src/index");

const [, , command, ...rest] = process.argv;

function printHelp() {
  console.log("Ecer Skills CLI - Propuestas de Ingeniería en Eficiencia Energética");
  console.log();
  console.log("Uso:");
  console.log("  npx ecer-skills find [consulta]    Buscar habilidades por término");
  console.log();
  console.log("Ejemplos:");
  console.log("  npx ecer-skills find solar");
  console.log("  npx ecer-skills find \"eficiencia motores\"");
  console.log("  npx ecer-skills find led");
}

if (!command || command === "help" || command === "--help" || command === "-h") {
  printHelp();
  process.exit(0);
}

if (command === "find") {
  const query = rest.join(" ");
  find(query);
} else {
  console.error(`\x1b[31mComando desconocido: "${command}"\x1b[0m`);
  console.error();
  printHelp();
  process.exit(1);
}
