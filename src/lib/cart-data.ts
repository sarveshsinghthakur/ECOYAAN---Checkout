export interface CartItem {
  product_id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  image: string;
}

export interface CartData {
  cartItems: CartItem[];
  shipping_fee: number;
  discount_applied: number;
}

const MOCK_CART_DATA: CartData = {
  cartItems: [
    {
      product_id: 101,
      product_name: "Bamboo Toothbrush (Pack of 4)",
      product_price: 299,
      quantity: 2,
      image: "via.placeholder.com/150",
    },
    {
      product_id: 102,
      product_name: "Reusable Cotton Produce Bags",
      product_price: 450,
      quantity: 1,
      image: "via.placeholder.com/150",
    },
  ],
  shipping_fee: 50,
  discount_applied: 0,
};

export async function fetchCartData(): Promise<CartData> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  return structuredClone(MOCK_CART_DATA);
}

export function getSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    return total + item.product_price * item.quantity;
  }, 0);
}

export function getGrandTotal(cart: CartData): number {
  return getSubtotal(cart.cartItems) + cart.shipping_fee - cart.discount_applied;
}
