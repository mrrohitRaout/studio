export type Product = {
  id: string;
  name: string;
  brand: string;
  type: string;
  size: string;
  price: number;
  originalPrice?: number;
  store: string;
  imageUrl: string;
  imageHint: string;
  availability: 'in-stock' | 'out-of-stock';
  deliveryTime: string;
  returnPolicy: string;
  rating: number;
};
