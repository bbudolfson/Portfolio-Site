import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "../../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Cookie Finance Creator Tax Profile",
  description: "Cookie Finance Creator Tax Profile interactive prototype.",
};

const prototypeSrc = "/prototypes/creator-tax-profile/index.html";

const description =
  "A consolidation of tax information for Cookie Finance tax and accounting teams to complete a creator's taxes. Data pulls from multiple creator inputs and aligns to internal review processes and 3rd party tax filing software.";

export default function CreatorTaxProfilePage() {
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
          <h1 className="projectsFeaturedTitle">Cookie Finance Creator Tax Profile</h1>
          <p className="projectsFeaturedBody">{description}</p>
        </div>

        <figure className="projectsPrototypeFigure">
          <div className="projectsPrototypeFrame">
            <iframe
              src={prototypeSrc}
              title="Cookie Finance Creator Tax Profile interactive prototype"
              className="projectsPrototypeIframe"
              loading="lazy"
            />
          </div>
          <figcaption className="projectsPrototypeCaption">
            <span>Interactive prototype. Sample data only.</span>
            <a href={prototypeSrc} target="_blank" rel="noopener">
              Open full screen ↗
            </a>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
