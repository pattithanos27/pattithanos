import Link from "next/link";
import { SiteNavigation } from "@/components/site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Patti Thanos home">
          Patti Thanos
        </Link>
        <SiteNavigation />
      </div>
    </header>
  );
}
