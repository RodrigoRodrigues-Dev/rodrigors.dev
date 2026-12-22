import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FoundationView } from "@/components/foundation/Foundation/FoundationView";
import { isFoundationPageEnabled } from "@/config/env";
import { cormorantVariable } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Fundação visual",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  alternates: {
    canonical: "/dev/foundation",
  },
};

export default function FoundationPage() {
  if (!isFoundationPageEnabled()) {
    notFound();
  }

  return (
    <div className={cormorantVariable}>
      <FoundationView />
    </div>
  );
}
