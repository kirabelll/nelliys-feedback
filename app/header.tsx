"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/app/mode-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";

export default function Header() {
  const { t } = useLanguage();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
        <nav className="flex gap-4 text-base sm:text-lg font-medium">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            {t.header.brandLink}
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle variant="links" />
          <Link href="/admin">
            <Button variant="outline" size="sm" className="hidden">
              {t.header.adminLink}
            </Button>
          </Link>
          <ModeToggle />
        </div>
      </div>
      <hr />
    </div>
  );
}
