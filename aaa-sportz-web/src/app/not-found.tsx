import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "80svh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="display d1">Off the field.</h1>
        <p className="body" style={{ margin: "20px auto 30px" }}>That page doesn&rsquo;t exist.</p>
        <Link className="btn" href="/"><span>Back home</span></Link>
      </div>
    </section>
  );
}
