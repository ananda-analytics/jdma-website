import { academy } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="plate">
      <div className="plate-inner">
        <h2>{academy.name}</h2>
        <p className="motto">{academy.motto}</p>
        <div className="plate-links">
          <a href={academy.mentorForm}>Apply as a mentor</a>
          <a href={academy.menteeForm}>Apply as a mentee</a>
          <a href={`mailto:${academy.email}`}>{academy.email}</a>
          <a href={academy.donate}>Donate</a>
        </div>
        <p className="fine">The Jamaica Diaspora Mentorship Academy</p>
      </div>
    </footer>
  );
}
