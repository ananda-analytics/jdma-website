import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Sprig } from "@/components/Sprig";
import { academy, path, stars } from "@/content/site";
import { getNews } from "@/lib/news";

export const metadata: Metadata = {
  title: academy.name,
};

export default function HomePage() {
  const latest = getNews()[0];

  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">A mentorship academy</p>
        <h1>{academy.name}</h1>
        <p className="motto">{academy.motto}</p>
        <p className="lede">{academy.mission}</p>
        <div className="actions">
          <a className="button" href={academy.mentorForm}>
            Apply as a mentor
          </a>
          <a className="button quiet" href={academy.menteeForm}>
            Apply as a mentee
          </a>
        </div>
        <Sprig />
      </header>

      <FadeIn>
        <section className="block">
          <h2>Who it is for</h2>
          <p className="lede">
            Jamaican students ages 12–19, in grades 6–13, meet a diaspora mentor
            once a month by video. An adult is in the room with the mentee. The
            first deliverables are a CV, a cover letter, and a portfolio. Later
            work follows the mentee’s own goals.
          </p>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="block">
          <h2>The path</h2>
          <p className="lede">
            This is the sequence the academy publishes for someone joining now.
            The original twelve-step monitoring plan, including the 2024 launch
            dates, is on the logbooks page.
          </p>
          <ol className="steps">
            {path.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="num">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="block">
          <h2>Star mentees</h2>
          <p className="lede">
            Recognition follows attendance, the standard of the deliverables,
            and the bi-monthly reports.
          </p>
          <ul className="stars">
            {stars.map((star) => (
              <li className="star" key={star.name}>
                <h3>{star.name}</h3>
                <ul>
                  {star.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="block">
          <h2>Oversight</h2>
          <p>
            The advisory board vets mentors and checks in with mentees, parents
            or guardians, and a third contact. The academy monitors
            communication on its channels in order to protect mentees and
            mentors, with confidentiality controls and after consultation. The
            programme follows the common code of ethics of the EMCC, the ICF,
            and SF Coach.
          </p>
          <p>
            <Link href="/advisory-board">Meet the advisory board</Link>
          </p>
          <Sprig />
        </section>
      </FadeIn>

      {latest ? (
        <FadeIn>
          <section className="block">
            <h2>From the news board</h2>
            <p className="meta">{latest.displayDate}</p>
            <h3>{latest.title}</h3>
            <p>{latest.summary}</p>
            <p>
              <Link href={`/news/${latest.slug}`}>Read the note</Link>
            </p>
          </section>
        </FadeIn>
      ) : null}
    </div>
  );
}
