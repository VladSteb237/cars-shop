export type ActionResponse = {
  message: string;
  status?: "success" | "error";
};

export type actionFunction = (
  prevState: any,
  formData: FormData,
) => Promise<ActionResponse>;

export type CartItem = {
  productId: string;
  image: string;
  title: string;
  price: string;
  amount: number;
  company: string;
};

export type CartState = {
  cartItems: CartItem[];
  numItemsInCart: number;
  cartTotal: number;
  shipping: number;
  tax: number;
  orderTotal: number;
};
