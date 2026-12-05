import Link from "next/link";
import { contactDetails } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="footer-name">Patti Thanos</p>
          <p className="footer-note">
            Technology leadership grounded in hands-on delivery.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/contact/">Contact</Link>
          <a href={contactDetails.linkedIn} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
