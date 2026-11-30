"use client";

import { Check, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALE_OPTIONS, useLanguage } from "@/components/language-provider";

interface LanguageToggleProps {
  variant?: "dropdown" | "links";
}

export function LanguageToggle({ variant = "dropdown" }: LanguageToggleProps) {
  const { locale, setLocale, t } = useLanguage();
  const activeOption =
    LOCALE_OPTIONS.find((opt) => opt.code === locale) || LOCALE_OPTIONS[0];

  if (variant === "links") {
    return (
      <div
        role="group"
        aria-label={t.header.languageLabel}
        className="inline-flex items-center rounded-lg border bg-background/80 p-0.5 shadow-xs"
      >
        <span className="px-2 text-muted-foreground hidden sm:inline-flex items-center gap-1 text-xs">
          <Languages className="h-3.5 w-3.5" />
        </span>
        {LOCALE_OPTIONS.map((option) => {
          const isActive = locale === option.code;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLocale(option.code)}
              aria-pressed={isActive}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.nativeLabel}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 text-xs"
          aria-label={t.header.languageLabel}
        >
          <Languages className="h-3.5 w-3.5" />
          <span>{activeOption.nativeLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LOCALE_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.code}
            onClick={() => setLocale(option.code)}
            className="flex items-center justify-between gap-4"
          >
            <span>{option.nativeLabel}</span>
            {locale === option.code && <Check className="h-3.5 w-3.5 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
