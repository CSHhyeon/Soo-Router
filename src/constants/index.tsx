export const ROUTE_PATH = {
  MAIN: "/",
  TEST: "/test",
  USER_DETAIL: "/users/:userId",
  UNKNOWN: "/unknown",
  NOT_FOUND: "*",
} as const;

export const ROUTE_LINK = {
  USER_DETAIL: (userId: string) => `/users/${userId}`,
} as const;

export const NAV_ITEMS = [
  { to: ROUTE_PATH.MAIN, label: "Main" },
  { to: ROUTE_PATH.TEST, label: "Test" },
  { to: ROUTE_LINK.USER_DETAIL("1"), label: "User 1" },
  { to: ROUTE_PATH.UNKNOWN, label: "Unknown" },
] as const;
