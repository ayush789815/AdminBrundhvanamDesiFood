import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountedPrice?: number;
  weight: string;
  category: string;
  stock: number;
  image: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface ProductsState {
  items: Product[];
  loading: boolean;
  searchQuery: string;
  selectedCategory: string;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Mango Pickle', description: 'Traditional spicy mango pickle', price: 299, discountedPrice: 249, weight: '500g', category: 'Pickles', stock: 45, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-15' },
  { id: '2', name: 'Lemon Pickle', description: 'Tangy lemon pickle with spices', price: 199, weight: '400g', category: 'Pickles', stock: 32, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-14' },
  { id: '3', name: 'Sambar Powder', description: 'Aromatic sambar masala powder', price: 149, discountedPrice: 129, weight: '250g', category: 'Powders', stock: 78, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-13' },
  { id: '4', name: 'Rasam Powder', description: 'Authentic rasam spice mix', price: 129, weight: '200g', category: 'Powders', stock: 56, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-12' },
  { id: '5', name: 'Mysore Pak', description: 'Traditional ghee sweet', price: 399, discountedPrice: 349, weight: '500g', category: 'Sweets', stock: 12, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-11' },
  { id: '6', name: 'Jangri', description: 'Crispy orange sweet', price: 299, weight: '300g', category: 'Sweets', stock: 8, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-10' },
  { id: '7', name: 'Murukku', description: 'Crunchy rice flour snack', price: 179, weight: '350g', category: 'Snacks', stock: 65, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-09' },
  { id: '8', name: 'Chakli', description: 'Spiral crispy snack', price: 159, discountedPrice: 139, weight: '300g', category: 'Snacks', stock: 42, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-08' },
  { id: '9', name: 'Cold Pressed Coconut Oil', description: 'Pure virgin coconut oil', price: 549, weight: '1L', category: 'Oils', stock: 28, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-07' },
  { id: '10', name: 'Gingelly Oil', description: 'Traditional sesame oil', price: 449, discountedPrice: 399, weight: '1L', category: 'Oils', stock: 3, image: '/placeholder.svg', status: 'inactive', createdAt: '2024-01-06' },
  { id: '11', name: 'Tomato Pickle', description: 'Spicy tomato pickle', price: 179, weight: '350g', category: 'Pickles', stock: 25, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-05' },
  { id: '12', name: 'Idli Podi', description: 'Spicy powder for idli', price: 99, weight: '150g', category: 'Powders', stock: 92, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-04' },
  { id: '13', name: 'Laddu', description: 'Boondi laddu sweet', price: 349, weight: '500g', category: 'Sweets', stock: 18, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-03' },
  { id: '14', name: 'Banana Chips', description: 'Crispy Kerala banana chips', price: 129, weight: '250g', category: 'Snacks', stock: 55, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-02' },
  { id: '15', name: 'Groundnut Oil', description: 'Cold pressed peanut oil', price: 399, weight: '1L', category: 'Oils', stock: 35, image: '/placeholder.svg', status: 'active', createdAt: '2024-01-01' },
];

const initialState: ProductsState = {
  items: mockProducts,
  loading: false,
  searchQuery: '',
  selectedCategory: 'all',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.unshift(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    toggleProductStatus: (state, action: PayloadAction<string>) => {
      const product = state.items.find(p => p.id === action.payload);
      if (product) product.status = product.status === 'active' ? 'inactive' : 'active';
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    updateStock: (state, action: PayloadAction<{ id: string; stock: number }>) => {
      const product = state.items.find(p => p.id === action.payload.id);
      if (product) product.stock = action.payload.stock;
    },
  },
});

export const { addProduct, updateProduct, deleteProduct, toggleProductStatus, setSearchQuery, setSelectedCategory, updateStock } = productsSlice.actions;
export default productsSlice.reducer;