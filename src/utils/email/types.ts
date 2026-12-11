
import { Product } from "@/data/products";

export interface CartItem extends Product {
  quantity: number;
}

export interface ShippingDetails {
  name: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderInvoiceProps {
  email: string;
  orderItems: CartItem[];
  orderTotal: number;
  shippingDetails: ShippingDetails;
  orderId: string;
  orderDate: string;
}
