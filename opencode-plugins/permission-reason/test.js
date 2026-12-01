const assert = require("node:assert/strict");
const { match } = require("./match.js");

const cases = [
  ['python3 -c "print(1)"', "python3 -c"],
  ["cd /x && bash -c 'ls'", "bash -c"],
  ["grep 'bash -c' file", null],
  ["php -r 'echo 1;'", null],
  ["git checkout -b opencode/wip-snapshot-1", null],
];

let failures = 0;
for (const [index, [input, expected]] of cases.entries()) {
  try {
    assert.equal(match(input), expected);
    console.log(`PASS ${index + 1}`);
  } catch (error) {
    failures += 1;
    console.log(`FAIL ${index + 1}: ${error.message}`);
  }
}

if (failures > 0) process.exit(1);
