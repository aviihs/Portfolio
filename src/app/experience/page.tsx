import type { Metadata } from "next";
import PageShell from "../../components/Sections/PageShell";
import Experience from "../../components/Sections/Experience";
import { Process } from "../../components/Sections/ServicesProcess";
import { createPageMetadata, SITE_PAGES } from "../../constants/seo";

export const metadata: Metadata = createPageMetadata(
  SITE_PAGES.find((page) => page.path === "/experience")!
);

export default function Page() {
  return (
    <PageShell>
      <Experience />
      <Process />
    </PageShell>
  );
}
