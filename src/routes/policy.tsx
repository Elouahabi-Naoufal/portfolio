import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/site";

export const Route = createFileRoute("/policy")({
  head: () => ({
    meta: [
      { title: "Privacy & Terms — Naoufal Elouahabi" },
      {
        name: "description",
        content: "Privacy policy and terms for the Naoufal Elouahabi portfolio website.",
      },
      { property: "og:title", content: "Privacy & Terms — Naoufal Elouahabi" },
      { property: "og:description", content: "Privacy policy and terms of use." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/policy")],
  }),
  component: Policy,
});

function Policy() {
  return (
    <section className="wrap max-w-3xl py-16 md:py-20">
      <p className="label">Legal</p>
      <h1 className="display mt-3 text-5xl md:text-6xl">Privacy &amp; terms</h1>

      <div className="prose mt-10">
        <h2>Privacy</h2>
        <p>Last updated: November 2026.</p>
        <p>
          This site reads published project and article content from a self-hosted PocketBase
          instance. No visitor accounts, tracking pixels or advertising scripts are used.
        </p>
        <p>
          The contact form does not submit anything to a server. It builds a message in your own
          email client, so the text you write never reaches this site.
        </p>
        <p>
          The only browser storage used is a single <code>theme</code> key remembering whether you
          chose light or dark mode. It stays on your device.
        </p>

        <h2>Terms</h2>
        <p>
          The content is provided as-is for information. Project descriptions and metrics reflect
          work I did; they are not a warranty of fitness for any particular purpose.
        </p>
        <p>
          Code samples and written content remain mine unless a repository states otherwise.
          Third-party links are provided for convenience and are governed by their own terms.
        </p>
      </div>
    </section>
  );
}
