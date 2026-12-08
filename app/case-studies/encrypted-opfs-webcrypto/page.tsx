import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study/CaseStudyPage";
import { encryptedOpfs } from "@/content/case-studies/encrypted-opfs-webcrypto";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: `/case-studies/${encryptedOpfs.slug}`,
  title: encryptedOpfs.seoTitle,
  description: encryptedOpfs.seoDescription,
  type: "article",
});

export default function Page() {
  return <CaseStudyPage study={encryptedOpfs} />;
}
