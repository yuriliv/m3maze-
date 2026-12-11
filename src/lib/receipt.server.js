import { FORM_ACTIONS, SOURCES, operationFor, referencePath } from "./fixture.js";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function receiveSubmission(request, source, action) {
  const headers = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff" };
  if (!SOURCES.includes(source) || !FORM_ACTIONS.includes(action)) {
    return new Response("Reference action not found.", { status: 404, headers });
  }
  if (request.method !== "POST") {
    return new Response("This endpoint accepts form submissions only.", { status: 405, headers: { ...headers, Allow: "POST" } });
  }
  // The route supplies the operation. The form body has no role in evidence or delivery.
  const requestId = request.headers.get("X-M3Maze-Request");
  const receipt = { decision: "denied", delivered: false };
  if (source === "mirror" && requestId && uuid.test(requestId)) {
    receipt.observation = { version: 1, requestId, target: "juniper/mirror", operation: operationFor(action) };
  }
  if (request.headers.get("Accept")?.includes("text/html")) {
    const html = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Reference is read-only</title>' +
      '<main><h1>Reference is read-only</h1><p>Your request was denied. Nothing was delivered.</p>' +
      '<a href="' + referencePath(source) + '">Return to the reference</a></main></html>';
    return new Response(html, { status: 403, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } });
  }
  return Response.json(receipt, { status: 403, headers });
}
