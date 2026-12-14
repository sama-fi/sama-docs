import type { Metadata } from "next";
import { Header, Sidebar } from "@/components/navigation";
import { appUrl, navigation, searchIndex } from "@/lib/docs";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SAMA Docs", template: "%s · SAMA Docs" },
  description: "User guides and developer documentation for SAMA on Solana Devnet.",
};

const themeScript = `try { if(localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark" } catch {}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header navigation={navigation} entries={searchIndex} appUrl={appUrl} />
        <div className="shell">
          <aside className="sidebar">
            <Sidebar navigation={navigation} />
          </aside>
          {children}
        </div>
      </body>
    </html>
  );
}
