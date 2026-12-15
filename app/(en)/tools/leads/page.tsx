import type { Metadata } from "next";
import { LeadsTool } from "@/components/leads-tool";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Leads",
  description: "Internal tool.",
  robots: { index: false, follow: false }, // private: never indexed, not in the sitemap, not linked from the site
};

export default function Page() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Tools" }, { label: "Leads" }]}
        title={<>Your <span className="serif">leads.</span></>}
        lede="Every enquiry from the contact form and the callback popup, newest first. Mark each one as you follow up, add a note, and export to CSV."
      />
      <section className="section">
        <div className="wrap">
          <LeadsTool />
        </div>
      </section>
    </main>
  );
}
