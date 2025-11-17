import { Product } from "../types/Product";

export type Action =
  | { type: "SET_PRODUCTS"; payload: Product[] }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string };
  

export const productReducer = (state: Product[], action: Action): Product[] => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return action.payload; // reset toàn bộ
    case "ADD_PRODUCT":
      return [...state, action.payload]; // thêm sản phẩm
    case "UPDATE_PRODUCT":
      return state.map(p => (p.id === action.payload.id ? action.payload : p));
    default:
      return state;
  }
};
