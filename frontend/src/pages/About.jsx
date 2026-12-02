import PageOpener from "@/components/layout/PageOpener";
import Disciplines from "@/components/about/Disciplines";
import MissionVision from "@/components/about/MissionVision";
import Principles from "@/components/about/Principles";
import usePageMeta from "@/hooks/usePageMeta";
import { pageGraph } from "@/lib/structuredData";
import { PAGES } from "@/content/site";

/** Same graph the build writes into the static HTML for this route. */
const JSON_LD = pageGraph("/about");

export default function About() {
  usePageMeta({ ...PAGES["/about"], jsonLd: JSON_LD });

  return (
    <>
      <PageOpener
        kicker="ABOUT / WHO WE ARE"
        lines={["We build", "the layer", "underneath."]}
        lead="BITS (Business IT Services) is a technology company working across four disciplines that most businesses are forced to buy separately — engineering, design, AI and growth — and that only work properly when they're decided together."
        register={["Technology", "Design", "AI", "Growth"]}
      />
      <Disciplines />
      <MissionVision />
      <Principles />
    </>
  );
}
