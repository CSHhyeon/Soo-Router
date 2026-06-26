import { createContext } from "react";
import type { Params } from "../types";

// /users/:userId 같은 동적 경로에서 userId 값을 페이지에 전달함.
export const ParamsContext = createContext<Params>({});
