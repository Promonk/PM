import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface CartState {
  cartList: { id: number; name: string; price: number }[];
  total: number;
}

const initialState: CartState = {
  cartList: [],
  total: 0,
};


const updateTotal = (updatedCart: Array<any>) => {
    let total = 0;
    updatedCart.forEach(product => total += product.price);
    return total;
  }

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add(state, action: PayloadAction<{ id: number; name: string; price: number }>) {
      state.cartList.push(action.payload);
      state.total = updateTotal(state.cartList);
    },
    remove(state, action: PayloadAction<{ id: number; name: string; price: number }>) {
      const updatedCart = state.cartList.filter((current: any) => current.id !== action.payload.id);
      console.log(updatedCart);
      state.cartList = updatedCart;
      state.total = updateTotal(state.cartList);
    },
  },
});


export const {add, remove} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;