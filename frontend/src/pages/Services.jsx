import PageOpener from "@/components/layout/PageOpener";
import ServiceGroup from "@/components/services/ServiceGroup";
import Marquee from "@/components/ui/Marquee";
import usePageMeta from "@/hooks/usePageMeta";
import { pageGraph } from "@/lib/structuredData";
import { PAGES } from "@/content/site";
import { GROUPS } from "@/content/services";

/**
 * The catalogue is derived from GROUPS (src/content/services.js), not
 * restated alongside it.
 *
 * `pageGraph("/services")` runs `serviceCatalog` over the same array that
 * renders the page below, so the Service names and descriptions in the markup are the ones a visitor reads —
 * they cannot drift apart, and adding a service to GROUPS adds it to the
 * structured data without anyone remembering to. That equivalence between
 * visible content and markup is the thing Google actually checks for.
 *
 * The build writes the same graph into the static HTML for this route.
 */
const JSON_LD = pageGraph("/services");

export default function Services() {
  usePageMeta({ ...PAGES["/services"], jsonLd: JSON_LD });

  return (
    <>
      <PageOpener
        kicker="SERVICES / FULL INDEX"
        lines={["Everything", "we build."]}
        lead="Three groups of capability that are normally sold by three different companies. Here they're decided together, which is the only way the handoffs stop costing you anything."
        register={["Web", "AI", "Growth"]}
      />

      <div className="border-y border-ink bg-white py-4">
        <Marquee
          items={[
            "WEB DEVELOPMENT",
            "AI AUTOMATION",
            "VOICE AGENTS",
            "CHATBOTS",
            "CUSTOM SOFTWARE",
            "META ADS",
            "CONTENT",
          ]}
          duration={42}
          itemClassName="ts-display-wide text-[clamp(1.1rem,3vw,2.2rem)] text-ink"
          separator="／"
        />
      </div>

      {GROUPS.map((group, i) => (
        <ServiceGroup key={group.id} group={group} zone={i % 2 === 1 ? "ink" : "paper"} />
      ))}
    </>
  );
}
