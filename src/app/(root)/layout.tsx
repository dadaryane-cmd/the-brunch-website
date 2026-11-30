import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Brunch Cafe & Kitchen, Yerevan",
  robots: { index: false, follow: true },
};

/** Minimal root layout for `/`, which only forwards to a language. */
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#eeede8", color: "#101a17", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
