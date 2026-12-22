export const OPENING_STRIKE_MS = { dante: 850, vergil: 282 } as const;

export function openingGroupDuration(syncStrike: boolean) {
  return syncStrike ? 182 : 400;
}

export function openingGroupDelay(
  index: number,
  syncStrike: boolean,
  danteLead: boolean,
) {
  return (danteLead ? 45 : 0) + index * (syncStrike ? 20 : 60);
}

export const OPENING_GROUP_SELECTORS = [
  '[data-opening-group="title"]',
  '[data-opening-group="mark"]',
  '[data-opening-group="name"]',
  '[data-opening-group="description"]',
  '[data-opening-group="actions"]',
  '[data-opening-group="tools"]',
] as const;
