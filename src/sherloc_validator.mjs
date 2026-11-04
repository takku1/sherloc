/** Sherloc ledger validator (no dependencies).
 * Canonical validator: `node src/sherloc_validator.mjs <output.json> [--depth N]`
 * Contract: unified status vocabulary, dependency closure + DAG,
 * quarantine propagation, depth bound.
 */
import { readFileSync } from "node:fs";

export const STATUSES = new Set([
  "Open", "Pending", "Supports", "Contradicts", "Falsified",
  "Inconclusive", "Assumption", "Quarantined", "Established", "Serendipity",
]);

export const COSTS = new Set(["very low", "low", "medium", "high", "very high"]);

export const EVIDENCE_TYPES = new Set([
  "mathematical proof", "calculation", "experiment", "observation",
  "source citation", "simulation", "static analysis", "benchmark",
  "trace", "expert testimony", "assumption",
]);

export const CONFIDENCE_METHODS = new Set([
  "qualitative judgment", "calibrated probability", "Bayesian update",
  "likelihood ratio", "benchmark outcome", "mathematical proof", "assumption",
]);

const CORE_REQUIRED = [
  "claim_id", "claim", "depends_on", "depth",
  "test_inspection", "execution_command",
  "observation", "inference", "status",
];

/** Validate an investigation object. Returns an array of error strings (empty = valid). */
export function validateLedger(obj, depthTarget = 2) {
  const errors = [];
  const lines = obj?.proof_ledger;
  if (!Array.isArray(lines) || lines.length === 0) {
    return ["proof_ledger must be a non-empty array"];
  }
  const ids = lines.filter((ln) => ln && typeof ln === "object").map((ln) => ln.claim_id);
  const idset = new Set(ids);
  if (idset.size !== ids.length) errors.push("duplicate claim_id values");

  for (const ln of lines) {
    if (!ln || typeof ln !== "object") {
      errors.push("ledger entry must be an object");
      continue;
    }
    const cid = ln.claim_id ?? "?";
    for (const field of CORE_REQUIRED) {
      if (!(field in ln)) errors.push(`${cid}: missing required field '${field}'`);
    }
    if (!STATUSES.has(ln.status)) errors.push(`${cid}: unknown status '${ln.status}'`);
    if (!Number.isInteger(ln.depth) || ln.depth < 0) {
      errors.push(`${cid}: depth must be integer >= 0`);
    } else if (ln.depth > depthTarget + 1) {
      errors.push(`${cid}: depth ${ln.depth} exceeds bound ${depthTarget}+1`);
    }
    const deps = ln.depends_on;
    if (!Array.isArray(deps)) {
      errors.push(`${cid}: depends_on must be an array`);
    } else {
      for (const d of deps) {
        if (d === "none") continue;
        if (!idset.has(d)) errors.push(`${cid}: unknown dependency '${d}'`);
      }
    }
    if ("cost" in ln && !COSTS.has(ln.cost)) errors.push(`${cid}: unknown cost '${ln.cost}'`);
    if ("evidence_type" in ln && !EVIDENCE_TYPES.has(ln.evidence_type)) {
      errors.push(`${cid}: unknown evidence_type`);
    }
    if ("confidence_method" in ln && !CONFIDENCE_METHODS.has(ln.confidence_method)) {
      errors.push(`${cid}: unknown confidence_method`);
    }
    if (typeof ln.observation !== "string" || !ln.observation.trim()
      || typeof ln.inference !== "string" || !ln.inference.trim()) {
      errors.push(`${cid}: observation and inference must both be non-empty`);
    }
  }

  // Cycle check over the depends_on DAG.
  const graph = new Map();
  for (const ln of lines) {
    if (ln && typeof ln.claim_id === "string") {
      graph.set(ln.claim_id, (Array.isArray(ln.depends_on) ? ln.depends_on : []).filter((d) => d !== "none"));
    }
  }
  const visited = new Map(); // 1 = in stack, 2 = done
  const visit = (node, stack) => {
    const state = visited.get(node) ?? 0;
    if (state === 2) return;
    if (state === 1) {
      errors.push(`dependency cycle: ${[...stack, node].join(" -> ")}`);
      return;
    }
    visited.set(node, 1);
    for (const nxt of graph.get(node) ?? []) {
      if (graph.has(nxt)) visit(nxt, [...stack, node]);
    }
    visited.set(node, 2);
  };
  for (const node of graph.keys()) visit(node, []);

  // Quarantine propagation: failed deps must quarantine or reopen dependents.
  const byId = new Map(lines.filter((ln) => ln && typeof ln === "object").map((ln) => [ln.claim_id, ln]));
  const failed = new Set([...byId.entries()]
    .filter(([, ln]) => ln.status === "Falsified" || ln.status === "Contradicts")
    .map(([cid]) => cid));
  if (failed.size > 0) {
    for (const [cid, ln] of byId) {
      const deps = new Set((Array.isArray(ln.depends_on) ? ln.depends_on : []).filter((d) => d !== "none"));
      const hit = [...deps].filter((d) => failed.has(d));
      if (hit.length > 0
        && !["Quarantined", "Open", "Pending", "Falsified", "Contradicts"].includes(ln.status)) {
        errors.push(`${cid}: depends on failed ${hit.sort().join(",")} but status is '${ln.status}' (must be Quarantined/Open/Pending)`);
      }
    }
  }
  return errors;
}

function main(argv) {
  const [path, ...rest] = argv;
  if (!path || path === "-h" || path === "--help") {
    console.log("usage: node src/sherloc_validator.mjs <output.json> [--depth N]");
    return 2;
  }
  let depthFlag = null;
  const di = rest.indexOf("--depth");
  if (di !== -1) {
    depthFlag = Number.parseInt(rest[di + 1], 10);
    if (!Number.isInteger(depthFlag)) {
      console.error("error: --depth requires an integer");
      return 2;
    }
  }
  let obj;
  try {
    obj = JSON.parse(readFileSync(path, "utf-8"));
  } catch (err) {
    console.error(`error: cannot read ${path}: ${err.message}`);
    return 2;
  }
  const depth = depthFlag ?? (Number.isInteger(obj?.depth_target) ? obj.depth_target : 2);
  const errors = validateLedger(obj, depth);
  if (errors.length > 0) {
    console.log(`INVALID: ${errors.length} problem(s)`);
    for (const err of errors) console.log(` - ${err}`);
    return 1;
  }
  console.log(`VALID: ${obj.proof_ledger.length} ledger lines, depth<=${depth}`);
  return 0;
}

const invoked = process.argv[1] && import.meta.url.endsWith(process.argv[1].replaceAll("\\", "/").split("/").pop());
if (invoked) process.exitCode = main(process.argv.slice(2));
