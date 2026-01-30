import { createSlice } from '@reduxjs/toolkit';

interface DashboardStats {
  totalSales: number;
  ordersToday: number;
  totalProducts: number;
  activeCustomers: number;
}

interface SalesData {
  name: string;
  sales: number;
  orders: number;
}

interface DashboardState {
  stats: DashboardStats;
  salesData: SalesData[];
  loading: boolean;
}

const initialState: DashboardState = {
  stats: {
    totalSales: 245680,
    ordersToday: 24,
    totalProducts: 156,
    activeCustomers: 1280,
  },
  salesData: [
    { name: 'Mon', sales: 4200, orders: 18 },
    { name: 'Tue', sales: 5800, orders: 25 },
    { name: 'Wed', sales: 4900, orders: 21 },
    { name: 'Thu', sales: 6200, orders: 28 },
    { name: 'Fri', sales: 7100, orders: 32 },
    { name: 'Sat', sales: 8400, orders: 38 },
    { name: 'Sun', sales: 6800, orders: 29 },
  ],
  loading: false,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
});

export default dashboardSlice.reducer;