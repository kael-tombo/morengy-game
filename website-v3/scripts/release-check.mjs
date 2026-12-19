// Fails closed: a production build is refused while anything is unapproved.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function releaseBlockers(approvals, env) {
  const blockers = Object.entries(approvals)
    .filter(([key, value]) => key !== "note" && value !== "approved")
    .map(([key]) => `approval missing: ${key}`);
  if (!/^https:\/\/[^/]+$/.test(env.SITE_URL ?? "")) {
    blockers.push("SITE_URL must be an https origin without a trailing slash");
  }
  if (env.FORM_STORE === "file") blockers.push("FORM_STORE=file is for development only");
  if ("fighterRegister" in approvals && !["webhook", "neon"].includes(env.FORM_STORE)) {
    blockers.push("the fighter register names real people, so a private contact form (FORM_STORE=neon or webhook) must be open");
  }
  return blockers;
}

export function readApprovals() {
  return JSON.parse(readFileSync(new URL("../content/approvals.json", import.meta.url), "utf8"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const blockers = releaseBlockers(readApprovals(), process.env);
  if (blockers.length) {
    console.error("NO-GO\n" + blockers.map((b) => ` - ${b}`).join("\n"));
    process.exit(1);
  }
  console.log("GO: every approval is recorded.");
}
