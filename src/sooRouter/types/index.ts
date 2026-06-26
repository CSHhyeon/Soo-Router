import type { ReactElement, ReactNode } from "react";

// { [아무 문자열 key]: 문자열 value }
export type Params = Record<string, string>;

export interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

export interface RouterProps {
  children: ReactNode;
}

export interface RouteProps {
  path: string;
  element: ReactElement;
}
