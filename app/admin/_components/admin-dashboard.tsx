"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart3,
  Building2,
  Coffee,
  Download,
  ExternalLink,
  FilterIcon,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  PanelLeft,
  RefreshCw,
  Search,
  SlidersHorizontal,
  UserCheck,
  XIcon,
} from "lucide-react";
import { ModeToggle } from "@/app/mode-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";
import {
  ALL_QUESTIONS,
  AdminTab,
  Filters,
  SERVICE_TYPE_OPTIONS,
  ServiceFeedback,
  exportFeedbacksToCsv,
} from "./types";
import { SummaryView } from "./summary-view";
import { QuestionView } from "./question-view";
import { IndividualView } from "./individual-view";
import { ResponsesListView } from "./responses-list-view";
import {
  COFFEE_DISCOVERY_KEYS,
  COFFEE_EXPERIENCE_KEYS,
  COFFEE_ITEM_KEYS,
  COFFEE_PURPOSE_KEYS,
  COFFEE_QUESTION_IDS,
  CoffeeFeedback,
  CoffeeFilters,
  CoffeeQuestionId,
  exportCoffeeFeedbacksToCsv,
} from "./coffee-types";
import {
  CoffeeIndividualView,
  CoffeeQuestionView,
  CoffeeResponsesListView,
  CoffeeSummaryView,
} from "./coffee-views";

export type AdminCompany = "yetaf" | "nelliys-coffee";

interface AdminDashboardProps {
  initialTab?: AdminTab;
}

const VALID_TABS: AdminTab[] = ["summary", "question", "individual", "responses"];

export function AdminDashboard({ initialTab = "summary" }: AdminDashboardProps) {
  const { t } = useLanguage();
  const [company, setCompany] = useState<AdminCompany>("yetaf");
  const [feedbacks, setFeedbacks] = useState<ServiceFeedback[]>([]);
  const [coffeeFeedbacks, setCoffeeFeedbacks] = useState<CoffeeFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    ALL_QUESTIONS[0].id
  );
  const [selectedFeedbackId, setSelectedFeedbackId] = useState<string | null>(null);

  const [selectedCoffeeQuestionId, setSelectedCoffeeQuestionId] =
    useState<CoffeeQuestionId>(COFFEE_QUESTION_IDS[0]);
  const [selectedCoffeeId, setSelectedCoffeeId] = useState<string | null>(null);

  const [filters, setFilters] = useState<Filters>({
    search: "",
    serviceType: "",
    followUp: "",
    dateFrom: "",
    dateTo: "",
    overallSatisfaction: "",
  });

  const [coffeeFilters, setCoffeeFilters] = useState<CoffeeFilters>({
    search: "",
    overallExperience: "",
    visitPurpose: "",
    orderedItem: "",
    discoverySource: "",
    dateFrom: "",
    dateTo: "",
  });

  const fetchFeedbacks = useCallback(async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response = await fetch("/api/feedback");
      if (!response.ok) {
        throw new Error("Failed to fetch feedback");
      }
      const data = await response.json();
      setFeedbacks(Array.isArray(data.serviceFeedback) ? data.serviceFeedback : []);
      setCoffeeFeedbacks(
        Array.isArray(data.coffeeFeedback) ? data.coffeeFeedback : []
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab") as AdminTab | null;
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
    const companyParam = params.get("company");
    if (companyParam === "nelliys-coffee" || companyParam === "coffee") {
      setCompany("nelliys-coffee");
    }
    void fetchFeedbacks();
  }, [fetchFeedbacks]);

  const filteredFeedbacks = useMemo(() => {
    let filtered = [...feedbacks];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (fb) =>
          (fb.customerName && fb.customerName.toLowerCase().includes(searchLower)) ||
          (fb.companyName && fb.companyName.toLowerCase().includes(searchLower)) ||
          (fb.contactInfo && fb.contactInfo.toLowerCase().includes(searchLower)) ||
          (fb.mostLiked && fb.mostLiked.toLowerCase().includes(searchLower)) ||
          (fb.improvementAreas && fb.improvementAreas.toLowerCase().includes(searchLower))
      );
    }

    if (filters.serviceType && filters.serviceType !== "all") {
      filtered = filtered.filter((fb) =>
        (fb.serviceType || []).includes(filters.serviceType)
      );
    }

    if (filters.followUp && filters.followUp !== "all") {
      const followUpValue = filters.followUp === "true";
      filtered = filtered.filter((fb) => fb.followUpRequested === followUpValue);
    }

    if (filters.overallSatisfaction && filters.overallSatisfaction !== "all") {
      const satisfactionValue = parseInt(filters.overallSatisfaction, 10);
      filtered = filtered.filter((fb) => fb.overallSatisfaction === satisfactionValue);
    }

    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter((fb) => new Date(fb.createdAt) >= fromDate);
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter((fb) => new Date(fb.createdAt) <= toDate);
    }

    return filtered;
  }, [feedbacks, filters]);

  const filteredCoffeeFeedbacks = useMemo(() => {
    let filtered = [...coffeeFeedbacks];

    if (coffeeFilters.search) {
      const s = coffeeFilters.search.toLowerCase();
      filtered = filtered.filter(
        (fb) =>
          (fb.customerName && fb.customerName.toLowerCase().includes(s)) ||
          (fb.contactInfo && fb.contactInfo.toLowerCase().includes(s)) ||
          (fb.improvementSuggestion &&
            fb.improvementSuggestion.toLowerCase().includes(s))
      );
    }

    if (coffeeFilters.overallExperience && coffeeFilters.overallExperience !== "all") {
      filtered = filtered.filter(
        (fb) => fb.overallExperience === coffeeFilters.overallExperience
      );
    }

    if (coffeeFilters.visitPurpose && coffeeFilters.visitPurpose !== "all") {
      filtered = filtered.filter((fb) => fb.visitPurpose === coffeeFilters.visitPurpose);
    }

    if (coffeeFilters.orderedItem && coffeeFilters.orderedItem !== "all") {
      filtered = filtered.filter((fb) =>
        (fb.orderedItems || []).includes(coffeeFilters.orderedItem)
      );
    }

    if (coffeeFilters.discoverySource && coffeeFilters.discoverySource !== "all") {
      filtered = filtered.filter(
        (fb) => fb.discoverySource === coffeeFilters.discoverySource
      );
    }

    if (coffeeFilters.dateFrom) {
      const fromDate = new Date(coffeeFilters.dateFrom);
      filtered = filtered.filter((fb) => new Date(fb.createdAt) >= fromDate);
    }

    if (coffeeFilters.dateTo) {
      const toDate = new Date(coffeeFilters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter((fb) => new Date(fb.createdAt) <= toDate);
    }

    return filtered;
  }, [coffeeFeedbacks, coffeeFilters]);

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleCoffeeFilterChange = (key: keyof CoffeeFilters, value: string) => {
    setCoffeeFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      serviceType: "",
      followUp: "",
      dateFrom: "",
      dateTo: "",
      overallSatisfaction: "",
    });
  };

  const clearCoffeeFilters = () => {
    setCoffeeFilters({
      search: "",
      overallExperience: "",
      visitPurpose: "",
      orderedItem: "",
      discoverySource: "",
      dateFrom: "",
      dateTo: "",
    });
  };

  const isCoffee = company === "nelliys-coffee";
  const activeRecordsCount = isCoffee
    ? filteredCoffeeFeedbacks.length
    : filteredFeedbacks.length;
  const totalRecordsCount = isCoffee ? coffeeFeedbacks.length : feedbacks.length;

  const activeFilterCount = isCoffee
    ? Object.values(coffeeFilters).filter((v) => v !== "").length
    : Object.values(filters).filter((v) => v !== "").length;
  const hasActiveFilters = activeFilterCount > 0;

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileSidebarOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.replaceState({}, "", url.toString());
  };

  const switchCompany = (nextCompany: AdminCompany) => {
    setCompany(nextCompany);
    setMobileSidebarOpen(false);
    const url = new URL(window.location.href);
    if (nextCompany === "yetaf") {
      url.searchParams.delete("company");
    } else {
      url.searchParams.set("company", nextCompany);
    }
    window.history.replaceState({}, "", url.toString());
  };

  const handleInspectQuestion = (questionId: string) => {
    setSelectedQuestionId(questionId);
    switchTab("question");
  };

  const handleSelectRespondent = (feedbackId: string) => {
    setSelectedFeedbackId(feedbackId);
    switchTab("individual");
  };

  const handleInspectCoffeeQuestion = (questionId: CoffeeQuestionId) => {
    setSelectedCoffeeQuestionId(questionId);
    switchTab("question");
  };

  const handleSelectCoffeeRespondent = (feedbackId: string) => {
    setSelectedCoffeeId(feedbackId);
    switchTab("individual");
  };

  const navItems: Array<{
    id: AdminTab;
    label: string;
    shortLabel: string;
    icon: typeof BarChart3;
    badge?: string;
  }> = [
    {
      id: "summary",
      label: t.admin.nav.summary.label,
      shortLabel: t.admin.nav.summary.short,
      icon: BarChart3,
    },
    {
      id: "question",
      label: t.admin.nav.question.label,
      shortLabel: t.admin.nav.question.short,
      icon: HelpCircle,
      badge: String(isCoffee ? COFFEE_QUESTION_IDS.length : ALL_QUESTIONS.length),
    },
    {
      id: "individual",
      label: t.admin.nav.individual.label,
      shortLabel: t.admin.nav.individual.short,
      icon: UserCheck,
      badge: String(activeRecordsCount),
    },
    {
      id: "responses",
      label: t.admin.nav.responses.label,
      shortLabel: t.admin.nav.responses.short,
      icon: ListChecks,
      badge: String(activeRecordsCount),
    },
  ];

  const activeNav = navItems.find((n) => n.id === activeTab) || navItems[0];
  const cf = t.coffee.form;
  const ca = t.coffee.admin;
  const cs = t.coffee.companySelector;

  const SidebarContent = (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="h-14 flex items-center justify-between px-4 border-b border-sidebar-border shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
              isCoffee
                ? "bg-amber-700 text-white"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {isCoffee ? (
              <Coffee className="h-4 w-4" />
            ) : (
              <LayoutDashboard className="h-4 w-4" />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold leading-none truncate">
              {isCoffee ? cs.coffeeName : cs.yetafName}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1 truncate">
              {t.admin.brandSubtitle}
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden"
          aria-label="Close sidebar"
        >
          <XIcon className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Company Switcher */}
        <div className="space-y-1">
          <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {ca.companySwitchLabel}
          </div>
          <button
            type="button"
            onClick={() => switchCompany("yetaf")}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
              company === "yetaf"
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Building2 className="h-4 w-4 shrink-0" />
              <span className="truncate">{cs.yetafName}</span>
            </span>
            <span className="text-[11px] tabular-nums rounded-md bg-background/80 border px-1.5 py-0.5 text-muted-foreground">
              {feedbacks.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => switchCompany("nelliys-coffee")}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
              company === "nelliys-coffee"
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Coffee className="h-4 w-4 shrink-0 text-amber-600" />
              <span className="truncate">{cs.coffeeName}</span>
            </span>
            <span className="text-[11px] tabular-nums rounded-md bg-background/80 border px-1.5 py-0.5 text-muted-foreground">
              {coffeeFeedbacks.length}
            </span>
          </button>
        </div>

        {/* Dashboards Navigation */}
        <div className="space-y-1 pt-4 border-t border-sidebar-border">
          <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {t.admin.dashboardsLabel}
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="text-[11px] tabular-nums rounded-md bg-background/80 border px-1.5 py-0.5 text-muted-foreground">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Context-Aware Filters */}
        <div className="space-y-3 pt-4 border-t border-sidebar-border">
          <div className="flex items-center justify-between px-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t.admin.filtersLabel}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={isCoffee ? clearCoffeeFilters : clearFilters}
                className="text-[11px] text-primary hover:underline cursor-pointer"
              >
                {t.admin.reset} ({activeFilterCount})
              </button>
            )}
          </div>

          {!isCoffee ? (
            <div className="space-y-3 px-1">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {t.admin.filters.serviceType}
                </Label>
                <Select
                  value={filters.serviceType || "all"}
                  onValueChange={(value) =>
                    handleFilterChange("serviceType", value === "all" ? "" : value)
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={t.admin.filters.allServiceTypes} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.admin.filters.allServiceTypes}</SelectItem>
                    {SERVICE_TYPE_OPTIONS.map((serviceType) => (
                      <SelectItem key={serviceType.value} value={serviceType.value}>
                        {t.wizard.step1.serviceTypes[serviceType.value]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {t.admin.filters.overallSatisfaction}
                </Label>
                <Select
                  value={filters.overallSatisfaction || "all"}
                  onValueChange={(value) =>
                    handleFilterChange("overallSatisfaction", value === "all" ? "" : value)
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={t.admin.filters.allRatings} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.admin.filters.allRatings}</SelectItem>
                    <SelectItem value="5">5 {t.admin.filters.stars}</SelectItem>
                    <SelectItem value="4">4 {t.admin.filters.stars}</SelectItem>
                    <SelectItem value="3">3 {t.admin.filters.stars}</SelectItem>
                    <SelectItem value="2">2 {t.admin.filters.stars}</SelectItem>
                    <SelectItem value="1">1 {t.admin.filters.star}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {t.admin.filters.followUpRequested}
                </Label>
                <Select
                  value={filters.followUp || "all"}
                  onValueChange={(value) =>
                    handleFilterChange("followUp", value === "all" ? "" : value)
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={t.admin.filters.all} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.admin.filters.all}</SelectItem>
                    <SelectItem value="true">{t.admin.filters.yes}</SelectItem>
                    <SelectItem value="false">{t.admin.filters.no}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label htmlFor="dateFrom" className="text-[11px] text-muted-foreground">
                    {t.admin.filters.from}
                  </Label>
                  <Input
                    id="dateFrom"
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
                    className="h-8 text-xs bg-background px-2"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="dateTo" className="text-[11px] text-muted-foreground">
                    {t.admin.filters.to}
                  </Label>
                  <Input
                    id="dateTo"
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) => handleFilterChange("dateTo", e.target.value)}
                    className="h-8 text-xs bg-background px-2"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 px-1">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {ca.filterExperience}
                </Label>
                <Select
                  value={coffeeFilters.overallExperience || "all"}
                  onValueChange={(value) =>
                    handleCoffeeFilterChange(
                      "overallExperience",
                      value === "all" ? "" : value
                    )
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={ca.allExperiences} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{ca.allExperiences}</SelectItem>
                    {COFFEE_EXPERIENCE_KEYS.map((key) => (
                      <SelectItem key={key} value={key}>
                        {cf.q1Options[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {ca.filterPurpose}
                </Label>
                <Select
                  value={coffeeFilters.visitPurpose || "all"}
                  onValueChange={(value) =>
                    handleCoffeeFilterChange(
                      "visitPurpose",
                      value === "all" ? "" : value
                    )
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={ca.allPurposes} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{ca.allPurposes}</SelectItem>
                    {COFFEE_PURPOSE_KEYS.map((key) => (
                      <SelectItem key={key} value={key}>
                        {cf.q2Options[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {ca.filterOrderedItem}
                </Label>
                <Select
                  value={coffeeFilters.orderedItem || "all"}
                  onValueChange={(value) =>
                    handleCoffeeFilterChange(
                      "orderedItem",
                      value === "all" ? "" : value
                    )
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={ca.allItems} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{ca.allItems}</SelectItem>
                    {COFFEE_ITEM_KEYS.map((key) => (
                      <SelectItem key={key} value={key}>
                        {cf.q3Options[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {ca.filterDiscovery}
                </Label>
                <Select
                  value={coffeeFilters.discoverySource || "all"}
                  onValueChange={(value) =>
                    handleCoffeeFilterChange(
                      "discoverySource",
                      value === "all" ? "" : value
                    )
                  }
                >
                  <SelectTrigger className="w-full h-8 text-xs bg-background">
                    <SelectValue placeholder={ca.allSources} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{ca.allSources}</SelectItem>
                    {COFFEE_DISCOVERY_KEYS.map((key) => (
                      <SelectItem key={key} value={key}>
                        {cf.q6Options[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label htmlFor="coffeeFrom" className="text-[11px] text-muted-foreground">
                    {t.admin.filters.from}
                  </Label>
                  <Input
                    id="coffeeFrom"
                    type="date"
                    value={coffeeFilters.dateFrom}
                    onChange={(e) => handleCoffeeFilterChange("dateFrom", e.target.value)}
                    className="h-8 text-xs bg-background px-2"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="coffeeTo" className="text-[11px] text-muted-foreground">
                    {t.admin.filters.to}
                  </Label>
                  <Input
                    id="coffeeTo"
                    type="date"
                    value={coffeeFilters.dateTo}
                    onChange={(e) => handleCoffeeFilterChange("dateTo", e.target.value)}
                    className="h-8 text-xs bg-background px-2"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-3 border-t border-sidebar-border shrink-0">
        <Link href={isCoffee ? "/?company=nelliys-coffee" : "/"} className="block">
          <Button variant="outline" size="sm" className="w-full justify-between text-xs">
            <span>{t.admin.openForm}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  );

  const activeSearchValue = isCoffee ? coffeeFilters.search : filters.search;
  const handleSearchChange = (value: string) => {
    if (isCoffee) {
      handleCoffeeFilterChange("search", value);
    } else {
      handleFilterChange("search", value);
    }
  };

  return (
    <div className="h-screen overflow-hidden flex bg-muted/30 dark:bg-background font-sans">
      <aside
        className={`hidden lg:block h-full shrink-0 border-r border-sidebar-border transition-all duration-200 overflow-hidden ${
          desktopSidebarOpen ? "w-64" : "w-0 border-r-0"
        }`}
      >
        <div className="w-64 h-full">{SidebarContent}</div>
      </aside>

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-sidebar-border transform transition-transform duration-200 lg:hidden ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {SidebarContent}
      </aside>

      <div className="flex-1 min-w-0 h-full flex flex-col overflow-y-auto">
        <header className="sticky top-0 z-30 shrink-0 h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setDesktopSidebarOpen((prev) => !prev)}
              className="hidden lg:inline-flex"
              aria-label="Toggle sidebar"
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden"
              aria-label="Open filters and navigation"
            >
              <FilterIcon className="h-4 w-4" />
            </Button>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <div className="flex items-center gap-1.5 text-sm truncate">
              <span className="text-muted-foreground hidden sm:inline">
                {isCoffee ? cs.coffeeName : cs.yetafName}
              </span>
              <span className="text-muted-foreground hidden sm:inline">/</span>
              <span className="font-medium truncate">{activeNav.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:block w-52 lg:w-60">
              <Search className="h-4 w-4 text-muted-foreground absolute left-2.5 top-2" />
              <Input
                value={activeSearchValue}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t.admin.searchPlaceholder}
                className="h-8 pl-8 text-xs bg-muted/40"
              />
            </div>

            <LanguageToggle variant="dropdown" />

            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => fetchFeedbacks(true)}
              disabled={refreshing || loading}
              aria-label={t.admin.refresh}
              title={t.admin.refresh}
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            </Button>

            <ModeToggle />

            <Button
              size="sm"
              onClick={() =>
                isCoffee
                  ? exportCoffeeFeedbacksToCsv(filteredCoffeeFeedbacks)
                  : exportFeedbacksToCsv(filteredFeedbacks)
              }
              disabled={activeRecordsCount === 0}
              className="h-8 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.admin.downloadCsv}</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Compact Mobile/Tablet Company Switcher + Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight">
                    {isCoffee ? ca.dashboardTitle : t.admin.dashboardTitle}
                  </h1>
                  <Badge variant="secondary" className="tabular-nums">
                    {activeRecordsCount}{" "}
                    {activeRecordsCount === 1
                      ? t.admin.responseSingular
                      : t.admin.responsePlural}
                  </Badge>
                  {hasActiveFilters && (
                    <Badge variant="outline" className="text-xs">
                      {t.admin.filteredFrom} {totalRecordsCount} {t.admin.totalWord}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {isCoffee ? ca.dashboardSubtitle : t.admin.dashboardSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Inline Company Toggle for quick switching */}
                <div className="inline-flex items-center rounded-lg border bg-card p-1 shadow-xs">
                  <button
                    type="button"
                    onClick={() => switchCompany("yetaf")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      company === "yetaf"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    <span>{cs.yetafName}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchCompany("nelliys-coffee")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      company === "nelliys-coffee"
                        ? "bg-amber-700 text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Coffee className="h-3.5 w-3.5" />
                    <span>{cs.coffeeName}</span>
                  </button>
                </div>

                {/* Analysis View Tabs */}
                <div
                  role="tablist"
                  aria-label="Response analysis views"
                  className="inline-flex items-center rounded-lg border bg-card p-1 shadow-xs overflow-x-auto max-w-full"
                >
                  {navItems.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => switchTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          isActive
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="relative md:hidden">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-2.5" />
              <Input
                value={activeSearchValue}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t.admin.searchPlaceholder}
                className="pl-9 bg-background"
              />
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="h-32 animate-pulse bg-muted/50" />
                ))}
              </div>
            ) : error ? (
              <Card className="max-w-md mx-auto mt-6">
                <CardHeader>
                  <CardTitle className="text-destructive">Error</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{error}</p>
                  <Button onClick={() => fetchFeedbacks()} className="mt-4" size="sm">
                    {t.admin.refresh}
                  </Button>
                </CardContent>
              </Card>
            ) : !isCoffee ? (
              <>
                {activeTab === "summary" && (
                  <SummaryView
                    feedbacks={filteredFeedbacks}
                    onInspectQuestion={handleInspectQuestion}
                    onSelectRespondent={handleSelectRespondent}
                  />
                )}

                {activeTab === "question" && (
                  <QuestionView
                    feedbacks={filteredFeedbacks}
                    selectedQuestionId={selectedQuestionId}
                    onSelectQuestionId={setSelectedQuestionId}
                    onSelectRespondent={handleSelectRespondent}
                  />
                )}

                {activeTab === "individual" && (
                  <IndividualView
                    feedbacks={filteredFeedbacks}
                    selectedFeedbackId={selectedFeedbackId}
                    onSelectFeedbackId={setSelectedFeedbackId}
                  />
                )}

                {activeTab === "responses" && (
                  <ResponsesListView
                    feedbacks={filteredFeedbacks}
                    hasActiveFilters={hasActiveFilters}
                    onClearFilters={clearFilters}
                    onSelectRespondent={handleSelectRespondent}
                  />
                )}
              </>
            ) : (
              <>
                {activeTab === "summary" && (
                  <CoffeeSummaryView
                    feedbacks={filteredCoffeeFeedbacks}
                    onInspectQuestion={handleInspectCoffeeQuestion}
                    onSelectRespondent={handleSelectCoffeeRespondent}
                  />
                )}

                {activeTab === "question" && (
                  <CoffeeQuestionView
                    feedbacks={filteredCoffeeFeedbacks}
                    selectedQuestionId={selectedCoffeeQuestionId}
                    onSelectQuestionId={setSelectedCoffeeQuestionId}
                    onSelectRespondent={handleSelectCoffeeRespondent}
                  />
                )}

                {activeTab === "individual" && (
                  <CoffeeIndividualView
                    feedbacks={filteredCoffeeFeedbacks}
                    selectedId={selectedCoffeeId}
                    onSelectId={setSelectedCoffeeId}
                  />
                )}

                {activeTab === "responses" && (
                  <CoffeeResponsesListView
                    feedbacks={filteredCoffeeFeedbacks}
                    hasActiveFilters={hasActiveFilters}
                    onClearFilters={clearCoffeeFilters}
                    onSelectRespondent={handleSelectCoffeeRespondent}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}
    </div>
  );
}
