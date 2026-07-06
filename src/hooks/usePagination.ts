import { useLayoutEffect, useRef, useState } from "react";
import { SECTION_ORDER, NO_BREAK_SECTIONS, type SectionId } from "../components/resume/sectionConstants";

export interface PageBlock {
  sectionId: SectionId;
  itemIndices?: number[];
}

export type PagePlan = PageBlock[];

const PAGE_MAX_HEIGHT = 1330;
const PAGE_PADDING_TOP = 60;
const PAGE_PADDING_BOTTOM = 60;
const DIVIDER_HEIGHT = 26;
const USABLE_HEIGHT = PAGE_MAX_HEIGHT - PAGE_PADDING_TOP - PAGE_PADDING_BOTTOM - 20;

function calcHeight(el: Element | null): number {
  if (!el) return 0;
  const styles = window.getComputedStyle(el);
  const marginTop = parseFloat(styles.marginTop) || 0;
  const marginBottom = parseFloat(styles.marginBottom) || 0;
  return (el as HTMLElement).offsetHeight + marginTop + marginBottom;
}

const DEFAULT_PLAN: PagePlan[] = [SECTION_ORDER.map((sectionId) => ({ sectionId }))];

export function usePagination(dataVersion: unknown) {
  const measureRefs = useRef<Map<SectionId, HTMLElement | null>>(new Map());
  const refCallbacks = useRef<Map<SectionId, (el: HTMLElement | null) => void>>(new Map());
  const [pages, setPages] = useState<PagePlan[]>(DEFAULT_PLAN);

  function getRef(sectionId: SectionId) {
    let fn = refCallbacks.current.get(sectionId);
    if (!fn) {
      fn = (el: HTMLElement | null) => measureRefs.current.set(sectionId, el);
      refCallbacks.current.set(sectionId, fn);
    }
    return fn;
  }

  useLayoutEffect(() => {
    const plan: PagePlan[] = [];
    let currentPage: PageBlock[] = [];
    let currentHeight = 0;

    for (const sectionId of SECTION_ORDER) {
      const el = measureRefs.current.get(sectionId);
      if (!el) continue;

      if (!NO_BREAK_SECTIONS.has(sectionId)) {
        const height = calcHeight(el);
        if (currentHeight > 0 && currentHeight + height > USABLE_HEIGHT) {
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
        const withDivider = calcHeight(itemEl) + DIVIDER_HEIGHT;
        if (currentHeight > 0 && currentHeight + withDivider > USABLE_HEIGHT) {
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
  }, [dataVersion]);

  return { getRef, pages };
}
