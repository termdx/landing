import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Services from "@/components/Services";
import StudioFooter from "@/components/StudioFooter";
import { TEAM_PATH } from "@/lib/seo";
import StudioScene from "./StudioScene";
import "./team.css";

const title = "Meet the team";
const description =
  "Meet TermDX co-founders Shivaraj and Harsh, and Shashi in sales. See how the studio works with you from the first brief to launch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: TEAM_PATH },
  openGraph: {
    title,
    description,
    url: TEAM_PATH,
    siteName: "TermDX",
    type: "website",
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    images: [TEAM_PATH + "/opengraph-image.png"],
  },
};

export default function TeamPage() {
  return (
    <div className="studio">
      <Nav current="team" />
      <main>
        <StudioScene />
        <Services />
      </main>
      <StudioFooter />
    </div>
  );
}
