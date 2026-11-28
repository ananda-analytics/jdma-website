import type { Metadata } from "next";
import { academy, launchRecord } from "@/content/site";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Logbooks",
};

export default function LogbooksPage() {
  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">Step 9</p>
        <h1>Logbooks</h1>
        <p className="lede">
          Mentors keep a log of meeting dates and times, the deliverables, and
          their commentary. This page explains that practice. It does not store
          session notes. The current log is the shared document the academy
          already uses.
        </p>
        <div className="actions">
          <a className="button" href={academy.logbook}>
            Open the mentor logbook
          </a>
        </div>
      </header>
      <FadeIn>
        <section className="block">
          <h2>What a log records</h2>
          <ul className="record">
            <li>The date and time of each monthly meeting.</li>
            <li>The deliverables submitted before the meeting.</li>
            <li>Feedback and commentary from the mentor.</li>
            <li>Material used in bi-monthly reports and the end-of-year review.</li>
          </ul>
        </section>
      </FadeIn>
      <FadeIn>
        <section className="block">
          <h2>The twelve-step monitoring plan</h2>
          <p className="lede">
            Published on the academy’s home page as the mentor workflow. Steps
            3 and 7 record the 2024 launches. They are part of the original
            plan, not a task for someone applying now.
          </p>
          <ol className="record">
            {launchRecord.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </FadeIn>
    </div>
  );
}
