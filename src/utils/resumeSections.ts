interface NoBreakCapableItem {
  noBreak?: boolean;
}

interface ItemsContainer {
  items?: unknown[];
}

function hasItemsArray(value: unknown): value is ItemsContainer {
  return typeof value === "object" && value !== null && Array.isArray((value as ItemsContainer).items);
}

function isNoBreakCapableItem(value: unknown): value is NoBreakCapableItem {
  return typeof value === "object" && value !== null && Boolean((value as NoBreakCapableItem).noBreak);
}

/**
 * A section is "no-break capable" (chunked item-by-item during pagination
 * instead of moved as a single block) when at least one of its items is
 * flagged with `noBreak: true` in the data.
 */
export function getNoBreakItems(sectionData: unknown): unknown[] | null {
  if (!hasItemsArray(sectionData)) return null;
  const items = sectionData.items ?? [];
  const hasNoBreakItem = items.some(isNoBreakCapableItem);
  return hasNoBreakItem ? items : null;
}
