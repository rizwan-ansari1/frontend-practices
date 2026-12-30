export interface Product {
  id: number;
  title: string;
  price: number;
  isLocal?: boolean;
}

export interface CartItem {
  lineId: string;
  productId: number;
  title: string;
  price: number;
  quantity: number;
}

export interface Review {
  id: number;
  body: string;
  user: { username: string };
}

export type RequestStatus = "idle" | "pending" | "succeeded" | "rejected";
