import PageOpener from "@/components/layout/PageOpener";
import Reasons from "@/components/why-us/Reasons";
import NoList from "@/components/why-us/NoList";
import usePageMeta from "@/hooks/usePageMeta";
import { pageGraph } from "@/lib/structuredData";
import { PAGES } from "@/content/site";

// The title (src/content/site.js) starts with the nav label, "Why Us", like
// every other route: a sitelink label is chosen from the agreement between
// title, nav anchor and URL slug.

/** Same graph the build writes into the static HTML for this route. */
const JSON_LD = pageGraph("/why-us");

export default function WhyUs() {
  usePageMeta({ ...PAGES["/why-us"], jsonLd: JSON_LD });

  return (
    <>
      <PageOpener
        zone="ink"
        kicker="WHY / BITS"
        lines={["No claims", "we can't", "back up."]}
        lead="Most agency sites open with numbers nobody can verify. This one doesn't. What follows is what we actually do, how we work, and the things we refuse to do — all of it checkable against the work itself."
        register={["Engineering", "Interface", "Automation", "Support"]}
      />
      <Reasons />
      <NoList />
    </>
  );
}
