import type { Params } from "../types";

function splitPath(path: string) {
  // false, 0, ""(빈 문자열), null, undefined, NaN 제거하기 위해 filter(Boolean)
  return path.split("/").filter(Boolean);
}

// "/users/:userId" 같은 경로와 "/users/1" 경로 매칭시키기 위함
export function matchPath(routePath: string, currentPath: string) {
  if (routePath === "*") {
    return {};
  }

  const routeParts = splitPath(routePath);
  const currentParts = splitPath(currentPath);

  if (routeParts.length !== currentParts.length) {
    return null;
  }

  const params: Params = {};

  for (let i = 0; i < routeParts.length; i += 1) {
    const routePart = routeParts[i];
    const currentPart = currentParts[i];

    // : 로 시작하면 params임을 알 수 있음.
    if (routePart.startsWith(":")) {
      const paramName = routePart.slice(1);
      params[paramName] = currentPart;
      continue;
    }

    if (routePart !== currentPart) {
      return null;
    }
  }

  return params;
}
