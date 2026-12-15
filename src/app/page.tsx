import type { Metadata } from "next";
import Home from "../components/Home/Home";
import Expertise from "../components/Sections/Expertise";
import Experience from "../components/Sections/Experience";
import { Services, Process } from "../components/Sections/ServicesProcess";
import { createPageMetadata, SITE_PAGES } from "../constants/seo";

const homeSeo = SITE_PAGES[0];

export const metadata: Metadata = createPageMetadata(homeSeo);

export default function HomePage() {
  return (
    <>
      <Home />
      <Expertise />
      <Experience />
      <Services />
      <Process />
    </>
  );
}
