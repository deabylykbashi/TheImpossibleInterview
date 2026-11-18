// Checks whether the typed text matches a rule. A rule can be:
//   "alice"            -> exact match (ignores case and extra spaces)
//   ["alice", "ali"]   -> any of several strings
//   /^al/              -> a regular expression
//   (text) => boolean  -> your own function (text is already trimmed + lowercase)
export function matches(rule, input) {
  const t = input.trim().toLowerCase();
  if (typeof rule === "string") return t === rule.toLowerCase();
  if (Array.isArray(rule)) return rule.some((r) => matches(r, input));
  if (rule instanceof RegExp) return rule.test(t);
  if (typeof rule === "function") return rule(t);
  return false;
}
