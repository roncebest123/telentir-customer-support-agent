import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Customer Support Agent with Telentir",
  description: "A careful support-workflow reference app for Telentir voice agents: intake, context, notes, and escalation drafts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
