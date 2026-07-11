import { useLayoutEffect, useRef, useState } from "react";
import type { SectionConfigEntry } from "../components/resume/layouts/layoutConfig";
import type { ResumeData, SectionId } from "../types/resume";

export interface PageBlock {
  sectionId: SectionId;
  itemIndices?: number[];
}

export type PagePlan = PageBlock[];

export interface PaginationConfig {
  maxHeight: number;
  padding: number;
  itemDividerHeight: number;
  sections: SectionConfigEntry[];
}

function calcHeight(el: Element | null): number {
  if (!el) return 0;
  const styles = window.getComputedStyle(el);
  const marginTop = parseFloat(styles.marginTop) || 0;
  const marginBottom = parseFloat(styles.marginBottom) || 0;
  return (el as HTMLElement).offsetHeight + marginTop + marginBottom;
}

export function usePagination(config: PaginationConfig, data: ResumeData) {
  const measureRefs = useRef<Map<SectionId, HTMLElement | null>>(new Map());
  const refCallbacks = useRef<Map<SectionId, (el: HTMLElement | null) => void>>(new Map());
  const [pages, setPages] = useState<PagePlan[]>(() => [
    config.sections.filter((section) => section.active).map((section) => ({ sectionId: section.name })),
  ]);

  function getRef(sectionId: SectionId) {
    let fn = refCallbacks.current.get(sectionId);
    if (!fn) {
      fn = (el: HTMLElement | null) => measureRefs.current.set(sectionId, el);
      refCallbacks.current.set(sectionId, fn);
    }
    return fn;
  }

  useLayoutEffect(() => {
    const { maxHeight, padding, itemDividerHeight } = config;
    const usableHeight = maxHeight - padding * 2 - 20;
    const activeSections = config.sections.filter((section) => section.active);

    const plan: PagePlan[] = [];
    let currentPage: PageBlock[] = [];
    let currentHeight = 0;

    for (const section of activeSections) {
      const sectionId = section.name;
      const el = measureRefs.current.get(sectionId);
      if (!el) continue;

      if (!section.noBreak) {
        const height = calcHeight(el);
        if (currentHeight > 0 && currentHeight + height > usableHeight) {
          plan.push(currentPage);
          currentPage = [];
          currentHeight = 0;
        }
        currentPage.push({ sectionId });
        currentHeight += height;
        continue;
      }

      const itemEls = Array.from(el.querySelectorAll(".no-break"));
      let chunk: number[] = [];

      itemEls.forEach((itemEl, idx) => {
        const withDivider = calcHeight(itemEl) + itemDividerHeight;
        if (currentHeight > 0 && currentHeight + withDivider > usableHeight) {
          if (chunk.length) currentPage.push({ sectionId, itemIndices: chunk });
          plan.push(currentPage);
          currentPage = [];
          currentHeight = 0;
          chunk = [];
        }
        chunk.push(idx);
        currentHeight += withDivider;
      });

      if (chunk.length) currentPage.push({ sectionId, itemIndices: chunk });
    }

    if (currentPage.length > 0 || plan.length === 0) {
      plan.push(currentPage);
    }

    setPages(plan);
  }, [config, data]);

  return { getRef, pages };
}
