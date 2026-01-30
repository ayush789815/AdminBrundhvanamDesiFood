import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  weight: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: string;
  paymentStatus: 'paid' | 'pending' | 'failed';
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
}

interface OrdersState {
  items: Order[];
  loading: boolean;
  statusFilter: OrderStatus | 'all';
  searchQuery: string;
}

const mockOrders: Order[] = [
  { id: 'ORD001', customerId: 'C1', customerName: 'Rajesh Kumar', customerEmail: 'rajesh@email.com', customerPhone: '+91 98765 43210', items: [{ productId: '1', name: 'Mango Pickle', quantity: 2, price: 249, weight: '500g' }, { productId: '3', name: 'Sambar Powder', quantity: 1, price: 129, weight: '250g' }], total: 627, status: 'pending', shippingAddress: '123 MG Road, Bangalore 560001', paymentStatus: 'paid', paymentMethod: 'UPI', createdAt: '2024-01-15T10:30:00', updatedAt: '2024-01-15T10:30:00' },
  { id: 'ORD002', customerId: 'C2', customerName: 'Priya Sharma', customerEmail: 'priya@email.com', customerPhone: '+91 87654 32109', items: [{ productId: '5', name: 'Mysore Pak', quantity: 1, price: 349, weight: '500g' }], total: 349, status: 'processing', shippingAddress: '456 Anna Nagar, Chennai 600040', paymentStatus: 'paid', paymentMethod: 'Card', createdAt: '2024-01-15T09:15:00', updatedAt: '2024-01-15T11:00:00' },
  { id: 'ORD003', customerId: 'C3', customerName: 'Venkat Rao', customerEmail: 'venkat@email.com', customerPhone: '+91 76543 21098', items: [{ productId: '9', name: 'Cold Pressed Coconut Oil', quantity: 2, price: 549, weight: '1L' }, { productId: '7', name: 'Murukku', quantity: 3, price: 179, weight: '350g' }], total: 1635, status: 'shipped', shippingAddress: '789 Jubilee Hills, Hyderabad 500033', paymentStatus: 'paid', paymentMethod: 'Net Banking', createdAt: '2024-01-14T14:20:00', updatedAt: '2024-01-15T08:00:00' },
  { id: 'ORD004', customerId: 'C4', customerName: 'Lakshmi Devi', customerEmail: 'lakshmi@email.com', customerPhone: '+91 65432 10987', items: [{ productId: '12', name: 'Idli Podi', quantity: 2, price: 99, weight: '150g' }, { productId: '4', name: 'Rasam Powder', quantity: 1, price: 129, weight: '200g' }], total: 327, status: 'delivered', shippingAddress: '321 Koramangala, Bangalore 560034', paymentStatus: 'paid', paymentMethod: 'COD', createdAt: '2024-01-13T11:45:00', updatedAt: '2024-01-15T16:30:00' },
  { id: 'ORD005', customerId: 'C5', customerName: 'Suresh Babu', customerEmail: 'suresh@email.com', customerPhone: '+91 54321 09876', items: [{ productId: '6', name: 'Jangri', quantity: 1, price: 299, weight: '300g' }], total: 299, status: 'cancelled', shippingAddress: '654 T Nagar, Chennai 600017', paymentStatus: 'failed', paymentMethod: 'Card', createdAt: '2024-01-12T16:00:00', updatedAt: '2024-01-12T18:00:00' },
  { id: 'ORD006', customerId: 'C6', customerName: 'Anitha Rajan', customerEmail: 'anitha@email.com', customerPhone: '+91 43210 98765', items: [{ productId: '2', name: 'Lemon Pickle', quantity: 1, price: 199, weight: '400g' }, { productId: '11', name: 'Tomato Pickle', quantity: 1, price: 179, weight: '350g' }], total: 378, status: 'pending', shippingAddress: '987 Indiranagar, Bangalore 560038', paymentStatus: 'pending', paymentMethod: 'UPI', createdAt: '2024-01-15T12:00:00', updatedAt: '2024-01-15T12:00:00' },
  { id: 'ORD007', customerId: 'C7', customerName: 'Karthik Naidu', customerEmail: 'karthik@email.com', customerPhone: '+91 32109 87654', items: [{ productId: '8', name: 'Chakli', quantity: 2, price: 139, weight: '300g' }, { productId: '14', name: 'Banana Chips', quantity: 2, price: 129, weight: '250g' }], total: 536, status: 'processing', shippingAddress: '147 Banjara Hills, Hyderabad 500034', paymentStatus: 'paid', paymentMethod: 'Wallet', createdAt: '2024-01-15T08:30:00', updatedAt: '2024-01-15T10:00:00' },
  { id: 'ORD008', customerId: 'C8', customerName: 'Meena Kumari', customerEmail: 'meena@email.com', customerPhone: '+91 21098 76543', items: [{ productId: '13', name: 'Laddu', quantity: 2, price: 349, weight: '500g' }, { productId: '5', name: 'Mysore Pak', quantity: 1, price: 349, weight: '500g' }], total: 1047, status: 'shipped', shippingAddress: '258 HSR Layout, Bangalore 560102', paymentStatus: 'paid', paymentMethod: 'Card', createdAt: '2024-01-14T15:45:00', updatedAt: '2024-01-15T09:30:00' },
  { id: 'ORD009', customerId: 'C9', customerName: 'Ramesh Iyer', customerEmail: 'ramesh@email.com', customerPhone: '+91 10987 65432', items: [{ productId: '15', name: 'Groundnut Oil', quantity: 1, price: 399, weight: '1L' }], total: 399, status: 'delivered', shippingAddress: '369 Adyar, Chennai 600020', paymentStatus: 'paid', paymentMethod: 'UPI', createdAt: '2024-01-12T09:00:00', updatedAt: '2024-01-14T17:00:00' },
  { id: 'ORD010', customerId: 'C10', customerName: 'Geetha Rani', customerEmail: 'geetha@email.com', customerPhone: '+91 09876 54321', items: [{ productId: '1', name: 'Mango Pickle', quantity: 1, price: 249, weight: '500g' }, { productId: '2', name: 'Lemon Pickle', quantity: 1, price: 199, weight: '400g' }, { productId: '11', name: 'Tomato Pickle', quantity: 1, price: 179, weight: '350g' }], total: 627, status: 'pending', shippingAddress: '741 Whitefield, Bangalore 560066', paymentStatus: 'paid', paymentMethod: 'Net Banking', createdAt: '2024-01-15T13:20:00', updatedAt: '2024-01-15T13:20:00' },
];

const initialState: OrdersState = {
  items: mockOrders,
  loading: false,
  statusFilter: 'all',
  searchQuery: '',
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    updateOrderStatus: (state, action: PayloadAction<{ id: string; status: OrderStatus }>) => {
      const order = state.items.find(o => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
        order.updatedAt = new Date().toISOString();
      }
    },
    setStatusFilter: (state, action: PayloadAction<OrderStatus | 'all'>) => {
      state.statusFilter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { updateOrderStatus, setStatusFilter, setSearchQuery } = ordersSlice.actions;
export default ordersSlice.reducer;