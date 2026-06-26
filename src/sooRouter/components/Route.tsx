import type { ReactElement } from "react";

interface RouteProps {
  path: string;
  element: ReactElement;
}

// 실제로 화면 그리는 용도X. Routes에 정보를 넘겨주는 용도로 사용함.
// 이 path면 이 element를 보여주라는 정보만 가짐.
export function Route(_: RouteProps) {
  return null;
}
