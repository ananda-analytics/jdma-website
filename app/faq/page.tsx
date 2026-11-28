import type { Metadata } from "next";
import { academy, faqs } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
};

export default function FaqPage() {
  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">Questions</p>
        <h1>Frequently asked</h1>
        <p className="lede">
          If the answer is not here, write to{" "}
          <a href={`mailto:${academy.email}`}>{academy.email}</a>.
        </p>
      </header>
      {faqs.map((item) => (
        <details className="faq" key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
      <div className="actions">
        <a className="button" href={academy.mentorForm}>
          Mentor form
        </a>
        <a className="button quiet" href={academy.menteeForm}>
          Mentee form
        </a>
      </div>
    </div>
  );
}
