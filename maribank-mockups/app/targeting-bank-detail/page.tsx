import { BankDetailPage } from "@/components/scene/BankDetailPage";

export const metadata = { title: "Targeting: bank view detail (backup) · Banking on good data" };

/** Backup of the first, denser bank view. ?present=1 hides the label; ?seg=idle&from=aisha pre-selects a segment and a customer. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return <BankDetailPage present={sp.present === "1"} params={sp} />;
}
