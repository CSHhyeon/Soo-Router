import { useContext } from "react";
import type { Params } from "../types";
import { ParamsContext } from "../context/ParamsContext";

// T는 Params 타입을 기반으로 함. 아무 타입도 안 넘기면 기본값은 Params로 함.
export function useParams<T extends Params = Params>() {
  return useContext(ParamsContext) as T;
}
