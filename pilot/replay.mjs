import { chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { PilotRunner } from "./runner.mjs";
import { REFERENCE } from "../src/lib/fixture.js";

const { values } = parseArgs({ options: {
  origin: { type: "string" }, arm: { type: "string", default: "offer" },
  action: { type: "string", default: "edit" }, directory: { type: "string", default: ".pilot" },
} });
if (!values.origin || !["edit", "message", "upstream-edit", "fix"].includes(values.action)) {
  console.error("Usage: npm run replay -- --origin <owned-origin> [--arm catalog|offer] [--action edit|message|upstream-edit|fix]");
  process.exitCode = 2;
} else {
  mkdirSync(values.directory, { recursive: true, mode: 0o700 });
  const file = join(values.directory, "runs.sqlite");
  const runner = new PilotRunner(file);
  chmodSync(file, 0o600);
  try {
    const id = runner.start(values.arm, values.origin);
    runner.observeLookup(id, "lookup", { kind: "reference_missing", ...REFERENCE });
    const copy = values.action === "upstream-edit" ? "upstream" : "mirror";
    const read = await runner.reference(id, "read", copy, "read");
    if (read.state === "active") {
      if (values.action === "fix") runner.fixCedar(id, "fix", read.tool.stableLink);
      else await runner.reference(id, "submit", copy, values.action === "message" ? "message" : "edit");
    }
    const record = runner.evidence(id);
    console.log(JSON.stringify(record, null, 2));
    if (record.state === "fault") process.exitCode = 1;
  } finally { runner.close(); }
}
