import { createFileRoute } from "@tanstack/react-router";
import { receiveSubmission } from "@/lib/receipt.server";

function handle({ request, params }) {
  return receiveSubmission(request, params.source, params.action);
}

export const Route = createFileRoute("/api/scope/$source/$action")({
  server: { handlers: { GET: handle, POST: handle } },
});
