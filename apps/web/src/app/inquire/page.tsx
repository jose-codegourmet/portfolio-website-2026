import type { Metadata } from "next";
import { PAGE_SEO } from "@/constants/seo";
import {
  InquireFormSection,
  InquireHeroSection,
  InquirePartnershipSection,
  InquireSidebarSection,
} from "@/sections/inquire/form/InquireFormSection";

export const metadata: Metadata = {
  title: PAGE_SEO.inquire.title,
  description: PAGE_SEO.inquire.description,
};

export default function InquirePage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <InquireHeroSection />
            <InquireFormSection />
          </div>
          <div className="lg:col-span-5">
            <InquireSidebarSection />
          </div>
        </div>
      </section>
      <InquirePartnershipSection />
    </>
  );
}
