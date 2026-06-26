import { useRouterContext } from "./useRouterContext";

export function useNavigate() {
  const { navigate } = useRouterContext();

  return navigate;
}
