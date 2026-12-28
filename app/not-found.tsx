import Link from "next/link";

export default function NotFound() {
  return (
    <div className="art">
      <h1>Page not found</h1>
      <div className="body">
        <p>
          <Link href="/">Return to the front page</Link>
        </p>
      </div>
    </div>
  );
}
