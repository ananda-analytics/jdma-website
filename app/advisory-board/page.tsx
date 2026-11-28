import type { Metadata } from "next";
import { boardRole, members } from "@/content/site";
import { FadeIn } from "@/components/FadeIn";
import { Sprig } from "@/components/Sprig";

export const metadata: Metadata = {
  title: "Advisory Board",
  description:
    "The role of the Jamaica Diaspora Mentorship Academy advisory board, and the members published by the academy.",
};

export default function AdvisoryBoardPage() {
  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">Due diligence</p>
        <h1>Advisory board</h1>
        <p className="lede">
          The board is a 10-member panel, agreed with the Ministry of Education
          and Youth, so that mentors are shortlisted with care. Nine members are
          published on the academy’s site. The page lists those nine.
        </p>
      </header>
      <FadeIn>
        <section className="block">
          <h2>What the board does</h2>
          <ul className="record">
            {boardRole.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Sprig />
        </section>
      </FadeIn>
      <FadeIn>
        <section className="block">
          <h2>Members</h2>
          <ul className="board">
            {members.map((member) => (
              <li className="member" key={member.name}>
                <h3>{member.name}</h3>
                <p className="place">
                  {member.role}
                  {member.place ? ` · ${member.place}` : ""}
                </p>
                <p>{member.bio}</p>
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>
    </div>
  );
}
