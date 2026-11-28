import type { Metadata } from "next";
import { academy, sponsors } from "@/content/site";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Sponsors and partners",
};

export default function SponsorsPage() {
  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">With thanks</p>
        <h1>Sponsors and partners</h1>
        <p className="lede">
          The academy publishes these institutions as its partners and
          sponsors. Organisations that want to help can write to{" "}
          <a href={`mailto:${academy.email}`}>{academy.email}</a>.
        </p>
      </header>
      <FadeIn>
        <section className="block">
          <ul className="sponsors">
            {sponsors.map((sponsor) => (
              <li className="sponsor" key={sponsor.name}>
                <h3>{sponsor.name}</h3>
                <p>{sponsor.note}</p>
              </li>
            ))}
          </ul>
          <div className="actions">
            <a className="button" href={academy.donate}>
              Donate through GoFundMe
            </a>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
