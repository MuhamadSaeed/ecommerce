export interface Testimonial {
  id: number;
  name: string;
  opin: string;
}

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
};

export interface CartItem {
  cart_item_id: number;
  product_id: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
}