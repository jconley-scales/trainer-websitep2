import { SITE } from "@/lib/site";

/** The deep-green strip under the home-page hero: four quick reasons to trust the trainer. */
export function HighlightsBar() {
  return (
    <div className="highlights">
      <ul className="wrap highlights-list" aria-label="At a glance">
        {SITE.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
