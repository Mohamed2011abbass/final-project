import type { Metadata } from "next";
import "./globals.css";
import "./command-palette.css";
import "./workspace.css";
import { ThemeProvider } from "@/components/theme-provider";
import { WorkspaceProvider } from "@/components/workspace-provider";

export const metadata: Metadata = {
  title: "Nexus CRM — Customer relationships, made clear",
  description: "A clear, modern workspace for your customers, deals, and team.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider><WorkspaceProvider>{children}</WorkspaceProvider></ThemeProvider>
      </body>
    </html>
  );
}
