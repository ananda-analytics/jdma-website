import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <header className="opening">
        <h1>This page is not on the site.</h1>
        <p>
          <Link href="/">Return to the academy</Link>
        </p>
      </header>
    </div>
  );
}
