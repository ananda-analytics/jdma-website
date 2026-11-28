import type { Metadata } from "next";
import { academy } from "@/content/site";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Resources and tools",
};

const items = [
  {
    title: "Mentor onboarding",
    text: "The onboarding kit previously hosted on the academy site.",
    href: "/documents/mentor-onboarding.pdf",
    label: "Open the mentor kit",
  },
  {
    title: "Mentee onboarding",
    text: "The mentee kit previously hosted on the academy site.",
    href: "/documents/mentee-onboarding.pdf",
    label: "Open the mentee kit",
  },
  {
    title: "Shared drive",
    text: "The Google Drive folder linked from the resources page.",
    href: academy.drive,
    label: "Open the drive",
  },
  {
    title: "Natalie Smith, e-books",
    text: "Training e-books linked by the academy.",
    href: academy.natalieSite,
    label: "Open the e-books",
  },
  {
    title: "Natalie Smith, video",
    text: "The YouTube channel named alongside those e-books.",
    href: academy.natalieYoutube,
    label: "Open the channel",
  },
  {
    title: "JDMA on YouTube",
    text: "Launch footage and notes on virtual diaspora engagement.",
    href: academy.youtube,
    label: "Open the academy channel",
  },
];

export default function ResourcesPage() {
  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">Resources and tools</p>
        <h1>Files and channels</h1>
        <p className="lede">
          Training files and the channels the academy already points people to.
          CV templates were listed on the old news board without a separate
          public link, so they are not repeated here.
        </p>
      </header>
      <FadeIn>
        <ul className="sponsors">
          {items.map((item) => (
            <li className="sponsor" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p>
                <a href={item.href}>{item.label}</a>
              </p>
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  );
}
