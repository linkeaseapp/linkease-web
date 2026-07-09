import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "@/styles/homepage.css";

type Props = {
  children: ReactNode;
  toggleId?: string;
};

export function PageShell({ children, toggleId = "le-page-nav-toggle" }: Props) {
  return (
    <div className="le-homepage-wrap">
      <SiteHeader toggleId={toggleId} />
      {children}
      <SiteFooter />
    </div>
  );
}
