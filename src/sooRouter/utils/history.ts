export function getCurrentPath() {
  return window.location.pathname;
}

export function pushPath(to: string) {
  window.history.pushState(null, "", to);
}
