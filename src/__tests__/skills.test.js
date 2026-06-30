const { strict: assert } = require("assert");
const { search, SKILLS } = require("../skills");

const test = (name, fn) => {
  try {
    fn();
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    process.exitCode = 1;
  }
};

console.log("skills.search()");

test("returns all skills when query is empty", () => {
  assert.equal(search("").length, SKILLS.length);
});

test("returns all skills when query is undefined", () => {
  assert.equal(search().length, SKILLS.length);
});

test("finds by name (case-insensitive)", () => {
  const results = search("LED");
  assert.ok(results.length >= 1);
  assert.ok(results.some((s) => s.id === "iluminacion-led"));
});

test("finds by tag", () => {
  const results = search("solar");
  assert.ok(results.length >= 1);
  assert.ok(results.some((s) => s.id === "solar-fotovoltaico"));
});

test("finds by category", () => {
  const results = search("Motores");
  assert.ok(results.some((s) => s.id === "variadores-frecuencia"));
});

test("finds by description keyword", () => {
  const results = search("ISO 50001");
  assert.ok(results.some((s) => s.id === "gestion-energia"));
});

test("supports multi-word queries", () => {
  const results = search("generacion solar");
  assert.ok(results.some((s) => s.id === "solar-fotovoltaico"));
});

test("returns empty array for unmatched query", () => {
  assert.equal(search("xyzzy-nonexistent-term-42").length, 0);
});
