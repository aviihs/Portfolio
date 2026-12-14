import type { Metadata } from "next";
import PageShell from "../../components/Sections/PageShell";
import Expertise from "../../components/Sections/Expertise";
import { Services } from "../../components/Sections/ServicesProcess";
import { createPageMetadata, SITE_PAGES } from "../../constants/seo";

export const metadata: Metadata = createPageMetadata(
  SITE_PAGES.find((page) => page.path === "/expertise")!
);

export default function Page() {
  return (
    <PageShell>
      <Expertise />
      <Services />
    </PageShell>
  );
}
