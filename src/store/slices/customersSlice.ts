import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'blocked';
  joinedAt: string;
  lastOrderAt: string;
}

interface CustomersState {
  items: Customer[];
  loading: boolean;
  searchQuery: string;
}

const mockCustomers: Customer[] = [
  { id: 'C1', name: 'Rajesh Kumar', email: 'rajesh@email.com', phone: '+91 98765 43210', totalOrders: 12, totalSpent: 8540, status: 'active', joinedAt: '2023-06-15', lastOrderAt: '2024-01-15' },
  { id: 'C2', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 87654 32109', totalOrders: 8, totalSpent: 5230, status: 'active', joinedAt: '2023-07-20', lastOrderAt: '2024-01-15' },
  { id: 'C3', name: 'Venkat Rao', email: 'venkat@email.com', phone: '+91 76543 21098', totalOrders: 15, totalSpent: 12450, status: 'active', joinedAt: '2023-05-10', lastOrderAt: '2024-01-14' },
  { id: 'C4', name: 'Lakshmi Devi', email: 'lakshmi@email.com', phone: '+91 65432 10987', totalOrders: 6, totalSpent: 3280, status: 'active', joinedAt: '2023-09-01', lastOrderAt: '2024-01-13' },
  { id: 'C5', name: 'Suresh Babu', email: 'suresh@email.com', phone: '+91 54321 09876', totalOrders: 3, totalSpent: 1540, status: 'blocked', joinedAt: '2023-10-15', lastOrderAt: '2024-01-12' },
  { id: 'C6', name: 'Anitha Rajan', email: 'anitha@email.com', phone: '+91 43210 98765', totalOrders: 9, totalSpent: 6720, status: 'active', joinedAt: '2023-08-05', lastOrderAt: '2024-01-15' },
  { id: 'C7', name: 'Karthik Naidu', email: 'karthik@email.com', phone: '+91 32109 87654', totalOrders: 11, totalSpent: 7890, status: 'active', joinedAt: '2023-06-25', lastOrderAt: '2024-01-15' },
  { id: 'C8', name: 'Meena Kumari', email: 'meena@email.com', phone: '+91 21098 76543', totalOrders: 7, totalSpent: 4560, status: 'active', joinedAt: '2023-07-30', lastOrderAt: '2024-01-14' },
  { id: 'C9', name: 'Ramesh Iyer', email: 'ramesh@email.com', phone: '+91 10987 65432', totalOrders: 4, totalSpent: 2340, status: 'active', joinedAt: '2023-11-10', lastOrderAt: '2024-01-12' },
  { id: 'C10', name: 'Geetha Rani', email: 'geetha@email.com', phone: '+91 09876 54321', totalOrders: 5, totalSpent: 3890, status: 'active', joinedAt: '2023-10-01', lastOrderAt: '2024-01-15' },
];

const initialState: CustomersState = {
  items: mockCustomers,
  loading: false,
  searchQuery: '',
};

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    toggleCustomerStatus: (state, action: PayloadAction<string>) => {
      const customer = state.items.find(c => c.id === action.payload);
      if (customer) customer.status = customer.status === 'active' ? 'blocked' : 'active';
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { toggleCustomerStatus, setSearchQuery } = customersSlice.actions;
export default customersSlice.reducer;