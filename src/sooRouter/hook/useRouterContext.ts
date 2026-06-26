import { useContext } from "react";
import { RouterContext } from "../context/RouterContext";

export function useRouterContext() {
  const context = useContext(RouterContext);

  if (!context) {
    throw new Error("Router components must be used within <Router />");
  }

  return context;
}
