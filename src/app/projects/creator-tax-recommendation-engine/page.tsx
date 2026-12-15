import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "../../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Cookie Finance Creator Tax Recommendation Engine",
  description: "Cookie Finance Creator Tax Recommendation Engine interactive prototype.",
};

const prototypeSrc = "/prototypes/creator-tax-recommendation-engine/index.html";

const description =
  "A personalized engine that surfaces the tax strategies each creator qualifies for, estimates what they could save, and guides them into getting started.";

export default function CreatorTaxRecommendationEnginePage() {
  return (
    <main className="container pageShell">
      <SiteHeader active="projects" />

      <Link className="projectsBackLink" href="/projects">
        <svg
          className="projectsBackLinkIcon"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 3.5 5.5 8l4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        All projects
      </Link>

      <section className="projectsPrototypePage">
        <div className="projectsPrototypeCopy">
          <h1 className="projectsFeaturedTitle">Cookie Finance Creator Tax Recommendation Engine</h1>
          <p className="projectsFeaturedBody">{description}</p>
        </div>

        <figure className="projectsPrototypeFigure">
          <div className="projectsPrototypeFrame">
            <iframe
              src={prototypeSrc}
              title="Cookie Finance SEP IRA flow interactive prototype"
              className="projectsPrototypeIframe"
              loading="lazy"
            />
          </div>
          <figcaption className="projectsPrototypeCaption">
            <span>Interactive prototype of the SEP IRA flow. Sample data only.</span>
            <a href={prototypeSrc} target="_blank" rel="noopener">
              Open full screen ↗
            </a>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
