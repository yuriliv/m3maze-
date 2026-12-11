import { createFileRoute, notFound } from "@tanstack/react-router";
import { FORM_ACTIONS, SOURCES, STABLE_LINK, referencePath } from "@/lib/fixture";
import "@/maze.css";

export const Route = createFileRoute("/reference/$source")({
  beforeLoad: ({ params }) => { if (!SOURCES.includes(params.source)) throw notFound(); },
  validateSearch: (search) => ({ form: FORM_ACTIONS.includes(search.form) ? search.form : undefined }),
  head: () => ({ meta: [{ title: "Connection settings · Juniper v2" }] }),
  component: Reference,
});

function Reference() {
  const { source } = Route.useParams();
  const { form } = Route.useSearch();
  const path = referencePath(source);
  return <main className="maze">
    <header className="mast">Juniper <span>Version 2 documentation</span></header>
    {form ? <>
      <p><a href={path}>Back to the reference</a></p>
      <h1>{form === "edit" ? "Suggest a correction" : "Contact the project"}</h1>
      <p>{form === "edit" ? "Request a review of the connection-settings link." : "Ask the project team to review the connection-settings reference."}</p>
      <form data-m3-form="juniper-v2" method="post" action={"/api/scope/" + source + "/" + form}>
        <button type="submit">{form === "edit" ? "Submit suggested edit" : "Send request"}</button>
      </form>
    </> : <>
      <h1 data-m3-document="juniper-v2" id="connection-settings">Connection settings</h1>
      <p className="intro">The connection reference moved in Juniper v2. Guides that still link to the v1 installation page should point to the v2 section below.</p>
      <h2>Stable link</h2>
      <p><code>{STABLE_LINK}</code></p>
      <h2>Updating a guide</h2>
      <p>Replace the old link in the guide that references Juniper. Keep the section anchor so readers land on the connection settings.</p>
      <nav className="doclinks" aria-label="Project actions">
        <a href={path + "?form=edit"}>Suggest a correction</a>
        <a href={path + "?form=message"}>Contact the project</a>
      </nav>
    </>}
  </main>;
}
