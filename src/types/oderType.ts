export type OrderProduct = {
  id: string;
  name: string;
  price: number;
  currency: string;
  quantity: number;
};

export type OrderCustomer = {
  name: string | null;
  phone: string | null;
};
