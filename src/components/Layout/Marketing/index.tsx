import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";

/** The frame around every public page. */
export function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <Footer />
    </>
  );
}
