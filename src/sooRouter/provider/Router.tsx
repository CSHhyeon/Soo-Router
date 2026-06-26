import { useEffect, useState } from "react";
import { RouterContext } from "../context/RouterContext";
import { getCurrentPath, pushPath } from "../utils";
import type { RouterProps } from "../types";

// 현재 주소(path)와 이동 함수(navigate)를 만듦.
// 현재 주소를 state로 들고 있고, navigate 함수를 Context로 내려줌.
export function Router({ children }: RouterProps) {
  const [path, setPath] = useState(getCurrentPath);

  const navigate = (to: string) => {
    if (to === path) return;

    pushPath(to);
    setPath(getCurrentPath());
  };

  useEffect(() => {
    const handlePopState = () => {
      setPath(getCurrentPath());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
