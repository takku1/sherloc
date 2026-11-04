/** Validator tests. Run: `node --test tests/` */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateLedger } from "../src/sherloc_validator.mjs";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");

function goodDoc() {
  return {
    proposition: "Cache hit rate improved",
    mode: "standard",
    depth_target: 2,
    initial_model: "M0: new policy helps",
    proof_ledger: [
      {
        claim_id: "1",
        claim: "Hit rate rose after deploy",
        depends_on: [],
        depth: 1,
        test_inspection: "Compare dashboards before/after",
        execution_command: "N/A",
        observation: "78% -> 84% over 7d",
        inference: "Supports M0",
        status: "Supports",
      },
      {
        claim_id: "1.1",
        claim: "No traffic mix shift explains it",
        depends_on: ["1"],
        depth: 2,
        test_inspection: "Property: mix(t) ~= mix(t-7d)",
        execution_command: "N/A",
        observation: "Mix within 1.2pp",
        inference: "Alternative weakened",
        status: "Supports",
      },
    ],
    conclusion: "M0 holds",
  };
}

describe("sherloc validator", () => {
  it("accepts a valid ledger", () => {
    assert.deepEqual(validateLedger(goodDoc(), 2), []);
  });

  it("rejects unknown status", () => {
    const doc = goodDoc();
    doc.proof_ledger[0].status = "Proven";
    assert.ok(validateLedger(doc, 2).some((e) => e.includes("unknown status")));
  });

  it("rejects unknown dependency", () => {
    const doc = goodDoc();
    doc.proof_ledger[1].depends_on = ["missing"];
    assert.ok(validateLedger(doc, 2).some((e) => e.includes("unknown dependency")));
  });

  it("requires quarantine propagation", () => {
    const doc = goodDoc();
    doc.proof_ledger[0].status = "Falsified";
    doc.proof_ledger[1].status = "Supports";
    assert.ok(validateLedger(doc, 2).some((e) => e.includes("Quarantined")));
  });

  it("accepts quarantine resolution", () => {
    const doc = goodDoc();
    doc.proof_ledger[0].status = "Falsified";
    doc.proof_ledger[1].status = "Quarantined";
    assert.deepEqual(validateLedger(doc, 2), []);
  });

  it("detects dependency cycles", () => {
    const doc = goodDoc();
    doc.proof_ledger[0].depends_on = ["1.1"];
    assert.ok(validateLedger(doc, 2).some((e) => e.includes("dependency cycle")));
  });

  it("ships parseable JSON schemas", () => {
    for (const name of ["proof-ledger.schema.json", "sherloc-output.schema.json"]) {
      const text = readFileSync(join(ROOT, "schemas", name), "utf-8");
      assert.ok(JSON.parse(text));
    }
  });
});
