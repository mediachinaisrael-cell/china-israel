"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useT } from "@/lib/crm/LangContext";

export default function LogoutButton() {
  const router = useRouter();
  const t = useT();

  async function handleLogout() {
    await fetch("/api/crm-auth", { method: "DELETE" });
    router.push("/crm/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-crm-border px-3 py-2 text-sm text-crm-muted transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
    >
      <LogOut className="h-4 w-4" />
      {t("nav.logout")}
    </button>
  );
}
