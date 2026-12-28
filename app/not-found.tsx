import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w">
      <div className="art notfound">
        <p className="kick red">Error 404</p>
        <h1>That page isn&rsquo;t in this issue.</h1>
        <p className="dek big">The story you&rsquo;re after may have moved, or never made the paper. The front page has the day&rsquo;s essential reading.</p>
        <p className="emptycta">
          <Link className="btn solid" href="/">
            Return to the front page
          </Link>
          <Link className="btn" href="/saved">
            Saved stories
          </Link>
        </p>
      </div>
    </div>
  );
}
