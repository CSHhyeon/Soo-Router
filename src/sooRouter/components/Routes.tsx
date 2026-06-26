import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { useRouterContext } from "../hook/useRouterContext";
import type { RouteProps } from "../types";
import { Route } from "./Route";
import { matchPath } from "../utils";
import { ParamsContext } from "../context/ParamsContext";

interface RoutesProps {
  children: ReactNode;
}

// Router가 가진 현재 path를 보고, 맞는 Route 하나를 찾아 렌더링함.
export function Routes({ children }: RoutesProps) {
  // 현재 브라우저 주소를 가져옴.
  const { path: currentPath } = useRouterContext();

  /*
   * children으로 들어온 것을 배열로 바꾸고(Children.toArray(children))
   * 진짜 Route만 남김. (isValidElement<RouteProps>(child) && child.type === Route)
   *
   * isValidElement(child): children에 React Element가 아닌 일반 문자, false, null 등이면 false
   * child.type === Route: children 안에 꼭 Route만 들어온다고 보장할 수 없어서 최종 확인함.
   */
  const routes = Children.toArray(children).filter(
    (child): child is ReactElement<RouteProps> =>
      isValidElement<RouteProps>(child) && child.type === Route,
  );
  for (const route of routes) {
    const params = matchPath(route.props.path, currentPath);

    if (params) {
      return (
        <ParamsContext.Provider value={params}>
          {route.props.element}
        </ParamsContext.Provider>
      );
    }
  }

  return null;
}
