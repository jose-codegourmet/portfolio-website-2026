import type { Metadata } from "next";
import { InquireWizard } from "@/components/pages/InquireWizard";
import { PageMain } from "@/components/pages/PageShell";

export const metadata: Metadata = { title: "Inquire" };

export default function InquirePage() {
  return (
    <PageMain>
      <section className="iw">
        <div className="wrap">
          <InquireWizard />
        </div>
      </section>
    </PageMain>
  );
}
