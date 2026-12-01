const FORMS = [
  ["python3 -c", /^python3\s+-c(?:\s|$)/],
  ["python -c", /^python\s+-c(?:\s|$)/],
  ["bash -c", /^bash\s+-c(?:\s|$)/],
  ["node -e", /^node\s+-e(?:\s|$)/],
  ["eval", /^eval\s+/],
];

function match(resource) {
  if (typeof resource !== "string") return null;

  const segments = resource.split(/;|&&|\|\||\||\r?\n/);
  for (const rawSegment of segments) {
    let segment = rawSegment.trim();
    while (/^[A-Za-z_][A-Za-z0-9_]*=(?:[^\s]*)(?:\s+|$)/.test(segment)) {
      segment = segment.replace(/^[A-Za-z_][A-Za-z0-9_]*=(?:[^\s]*)(?:\s+|$)/, "").trimStart();
    }
    for (const [form, pattern] of FORMS) {
      if (pattern.test(segment)) return form;
    }
  }
  return null;
}

module.exports = { match };
