import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="shell case-study">
        <p className="eyebrow mono">404 / PAGE MISSING</p>
        <div className="case-heading">
          <h1>
            Off the map<span>.</span>
          </h1>
          <p>This page could not be found.</p>
        </div>
        <Link href="/" className="button button-primary">
          <ArrowLeft size={17} /> Back to the portfolio
        </Link>
      </main>
    </>
  );
}
