
export type ParamsType = {
  startDate: string;
  endDate: string;
  priceMin: string;
  email: string;
  phone: string;
  sortBy: string;
  sortOrder: string;
  after: string;
  before: string;
};


export interface PaginationType {
  after: string;
  before: string;
}

export interface SaleType {
  _id: string;
  date: string;
  price: number;
  customerEmail: string;
  customerPhone: string;
  __v: number;
}

export interface TotalSaleType {
  day: string;
  totalSale: string;
}


export interface SalesContextType {
  Sales: SaleType[];
  setSales: React.Dispatch<React.SetStateAction<SaleType[]>>;

  TotalSales: TotalSaleType[];
  setTotalSales: React.Dispatch<React.SetStateAction<TotalSaleType[]>>;

  pagination: PaginationType;
  setPagination: React.Dispatch<React.SetStateAction<PaginationType>>;
  params: ParamsType;
  setParams: React.Dispatch<React.SetStateAction<ParamsType>>;
}
