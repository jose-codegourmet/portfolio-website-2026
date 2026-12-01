import Link from "next/link";
import { PageHero, PageMain } from "@/components/pages/PageShell";

export default function NotFound() {
  return (
    <PageMain>
      <PageHero
        title="Lost?"
        lead={
          <>
            That page doesn&apos;t exist.{" "}
            <Link href="/" className="u">
              Go home
            </Link>
            .
          </>
        }
      />
    </PageMain>
  );
}
