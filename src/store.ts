import { create, StateCreator } from "zustand";
import { createAuthSlice } from "./slices/auth.slice";

// Utility: infer the return type of a slice creator

type ExtractSlice<T> = T extends StateCreator<infer U, [], [], unknown>
  ? U
  : never;

// if you have more slices, add them here...arigato
const slices = [createAuthSlice] as const;

// This helps us to build the final store state type
type StoreState = ExtractSlice<(typeof slices)[number]>;

// Build store dynamically
export const useStore = create<StoreState>()((...a) => {
  return Object.assign({}, ...slices.map((fn) => fn(...a)));
});
