import type { ReactNode } from "react";
import { useRouterContext } from "../hook/useRouterContext";

interface LinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
}

// Router가 만든 navigate를 꺼내서 주소를 바꿈.
export function Link({
  to,
  children,
  className = "",
  activeClassName = "",
}: LinkProps) {
  const { path, navigate } = useRouterContext();

  const isActive = path === to;

  const linkClassName = isActive
    ? `${className} ${activeClassName}`
    : className;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} className={linkClassName} onClick={handleClick}>
      {children}
    </a>
  );
}
