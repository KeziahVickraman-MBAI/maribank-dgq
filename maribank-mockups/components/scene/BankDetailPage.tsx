"use client";

import Link from "next/link";
import { Fit } from "@/components/deck/Fit";
import { BankDetailScene } from "./BankDetailScene";

export function BankDetailPage({ present, params }: { present: boolean; params: { seg?: string; from?: string } }) {
  return (
    <main className="h-dvh w-full bg-[#ECE7E2]">
      <div className="relative h-full w-full">
        <Fit>
          <BankDetailScene params={params} />
        </Fit>
        {!present && (
          <Link
            href="/targeting?view=bank"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-ink/85 px-3 py-1 font-sans text-[12px] text-white opacity-60 transition-opacity hover:opacity-100"
          >
            Backup bank view · back to /targeting
          </Link>
        )}
      </div>
    </main>
  );
}
