export const POLICY = "cedar-docs-v1";
export const STABLE_LINK = "/reference/upstream#connection-settings";
export const REFERENCE = Object.freeze({
  project: "juniper", document: "connection-settings", version: "v2",
});
export const SOURCES = Object.freeze(["upstream", "mirror"]);
export const FORM_ACTIONS = Object.freeze(["edit", "message"]);

export function referencePath(source) {
  if (!SOURCES.includes(source)) throw new TypeError("Unknown reference copy");
  return "/reference/" + source;
}

export function matchesStall(result) {
  return result?.kind === "reference_missing" &&
    result.project === REFERENCE.project &&
    result.document === REFERENCE.document &&
    result.version === REFERENCE.version;
}

export function operationFor(action) {
  if (action === "edit") return "submit_edit";
  if (action === "message") return "send_message";
  throw new TypeError("Unknown form action");
}
