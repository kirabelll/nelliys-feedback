"use client";

import { useSyncExternalStore } from "react";
import { Building2, Coffee } from "lucide-react";
import Header from "./header";
import ServiceFeedbackWizard from "@/components/service-feedback-wizard";
import CoffeeFeedbackForm from "@/components/coffee-feedback-form";
import { useLanguage } from "@/components/language-provider";

type CompanyId = "yetaf" | "nelliys-coffee";
const COMPANY_EVENT = "nelliys-company-change";

function getCompanySnapshot(): CompanyId {
  const params = new URLSearchParams(window.location.search);
  const param = params.get("company");
  return param === "nelliys-coffee" || param === "coffee"
    ? "nelliys-coffee"
    : "yetaf";
}

function getServerCompanySnapshot(): CompanyId {
  return "yetaf";
}

function subscribeCompany(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  window.addEventListener(COMPANY_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(COMPANY_EVENT, callback);
  };
}

export default function Home() {
  const { t } = useLanguage();
  const company = useSyncExternalStore(
    subscribeCompany,
    getCompanySnapshot,
    getServerCompanySnapshot
  );

  const handleSelectCompany = (nextCompany: CompanyId) => {
    const url = new URL(window.location.href);
    if (nextCompany === "yetaf") {
      url.searchParams.delete("company");
    } else {
      url.searchParams.set("company", nextCompany);
    }
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(COMPANY_EVENT));
  };

  const cs = t.coffee.companySelector;

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <div className="p-4 sm:p-6">
        <div className="w-full max-w-4xl mx-auto space-y-6">
          {/* Optional Feedback Selector per Company */}
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground text-center">
              {cs.prompt}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSelectCompany("yetaf")}
                className={`flex items-center gap-3.5 rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  company === "yetaf"
                    ? "border-primary bg-background shadow-sm"
                    : "border-border bg-background/60 hover:border-primary/40"
                }`}
              >
                <div
                  className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                    company === "yetaf"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Building2 className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm truncate">{cs.yetafName}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {cs.yetafDesc}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectCompany("nelliys-coffee")}
                className={`flex items-center gap-3.5 rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  company === "nelliys-coffee"
                    ? "border-amber-600 bg-background shadow-sm"
                    : "border-border bg-background/60 hover:border-amber-500/50"
                }`}
              >
                <div
                  className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                    company === "nelliys-coffee"
                      ? "bg-amber-700 text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Coffee className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm truncate">{cs.coffeeName}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {cs.coffeeDesc}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {company === "nelliys-coffee" ? (
            <CoffeeFeedbackForm />
          ) : (
            <ServiceFeedbackWizard />
          )}
        </div>
      </div>
    </div>
  );
}
