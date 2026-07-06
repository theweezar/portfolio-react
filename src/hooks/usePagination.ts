import { useLayoutEffect, useRef, useState } from "react";
import type { ResumeConfig, ResumeData, SectionId } from "../types/resume";
import { getNoBreakItems } from "../utils/resumeSections";

export interface PageBlock {
  sectionId: SectionId;
  itemIndices?: number[];
}

export type PagePlan = PageBlock[];

function calcHeight(el: Element | null): number {
  if (!el) return 0;
  const styles = window.getComputedStyle(el);
  const marginTop = parseFloat(styles.marginTop) || 0;
  const marginBottom = parseFloat(styles.marginBottom) || 0;
  return (el as HTMLElement).offsetHeight + marginTop + marginBottom;
}

export function usePagination(config: ResumeConfig, data: ResumeData) {
  const measureRefs = useRef<Map<SectionId, HTMLElement | null>>(new Map());
  const refCallbacks = useRef<Map<SectionId, (el: HTMLElement | null) => void>>(new Map());
  const [pages, setPages] = useState<PagePlan[]>(() => [config.sectionOrder.map((sectionId) => ({ sectionId }))]);

  function getRef(sectionId: SectionId) {
    let fn = refCallbacks.current.get(sectionId);
    if (!fn) {
      fn = (el: HTMLElement | null) => measureRefs.current.set(sectionId, el);
      refCallbacks.current.set(sectionId, fn);
    }
    return fn;
  }

  useLayoutEffect(() => {
    const { page, dividerHeight, sectionOrder } = config;
    const usableHeight = page.maxHeight - page.paddingTop - page.paddingBottom - 20;

    const plan: PagePlan[] = [];
    let currentPage: PageBlock[] = [];
    let currentHeight = 0;

    for (const sectionId of sectionOrder) {
      const el = measureRefs.current.get(sectionId);
      if (!el) continue;

      const noBreakItems = getNoBreakItems(data[sectionId]);

      if (!noBreakItems) {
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
        const withDivider = calcHeight(itemEl) + dividerHeight;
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
