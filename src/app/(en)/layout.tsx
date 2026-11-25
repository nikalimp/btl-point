import { RootHtml } from "@/components/root-html";
import { baseMetadata, viewport as vp } from "@/lib/base-metadata";

export const metadata = baseMetadata;
export const viewport = vp;

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="en">{children}</RootHtml>;
}
