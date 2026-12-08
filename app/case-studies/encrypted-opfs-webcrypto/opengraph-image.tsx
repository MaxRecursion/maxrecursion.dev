import { encryptedOpfs } from "@/content/case-studies/encrypted-opfs-webcrypto";
import { caseStudyCard } from "@/lib/og-card";

export const alt = `Case study: ${encryptedOpfs.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return caseStudyCard({ kicker: encryptedOpfs.kicker, title: encryptedOpfs.title });
}
