"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export interface TabItem {
  id: string;
  name: string;
  sectionId: string;
}

export const TABS: TabItem[] = [
  { id: "hero", name: "index", sectionId: "hero" },
  { id: "about", name: "readme", sectionId: "about" },
  { id: "stack", name: "skills", sectionId: "stack" },
  { id: "projects", name: "projects", sectionId: "projects" },
  { id: "certificates", name: "certs", sectionId: "certificates" },
  { id: "contact", name: "contact", sectionId: "contact" },
];

// Sections without their own tab: they either belong to a neighbouring tab or to none ("").
const UNTABBED_SECTIONS: Record<string, string> = {
  work: "about",
  offduty: "",
  photography: "",
  misc: "",
};

export const IDETabBar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("hero");
  const isHomePage = pathname === "/";

  // IntersectionObserver to sync active tab with scroll position on home page
  useEffect(() => {
    if (!isHomePage) return;

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveTab(id in UNTABBED_SECTIONS ? UNTABBED_SECTIONS[id] : id);
        }
      });
    };

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    [...TABS.map((t) => t.sectionId), ...Object.keys(UNTABBED_SECTIONS)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHomePage]);

  const handleTabClick = (tab: TabItem, e: React.MouseEvent) => {
    if (isHomePage) {
      e.preventDefault();
      if (tab.sectionId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveTab("hero");
      } else {
        const element = document.getElementById(tab.sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setActiveTab(tab.sectionId);
        }
      }
    } else {
      e.preventDefault();
      router.push(`/#${tab.sectionId}`);
    }
  };

  return (
    <div className="flex items-center overflow-x-auto bg-[#0A0A0A] border-b border-[#232323] scrollbar-none select-none">
      {TABS.map((tab) => {
        const isActive = isHomePage && activeTab === tab.sectionId;
        return (
          <a
            key={tab.id}
            href={`/#${tab.sectionId}`}
            onClick={(e) => handleTabClick(tab, e)}
            className={`relative px-4 py-2.5 text-xs font-mono transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              isActive
                ? "text-[#EDEEE9] bg-[#000000] font-medium"
                : "text-[#6A6A6A] hover:text-[#CBD3CC] hover:bg-[#121212]"
            }`}
          >
            <span>{tab.name}</span>
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F2B705]" />
            )}
          </a>
        );
      })}
    </div>
  );
};
