import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  maxDiscount: number;
  usageCount: number;
  status: 'active' | 'inactive';
  expiresAt: string;
}

interface PromotionsState {
  items: Coupon[];
  loading: boolean;
}

const mockCoupons: Coupon[] = [
  { id: '1', code: 'WELCOME10', type: 'percentage', value: 10, minOrder: 500, maxDiscount: 100, usageCount: 45, status: 'active', expiresAt: '2024-02-28' },
  { id: '2', code: 'DIWALI25', type: 'percentage', value: 25, minOrder: 1000, maxDiscount: 250, usageCount: 120, status: 'active', expiresAt: '2024-01-31' },
  { id: '3', code: 'FLAT100', type: 'fixed', value: 100, minOrder: 800, maxDiscount: 100, usageCount: 78, status: 'active', expiresAt: '2024-03-15' },
  { id: '4', code: 'SUMMER20', type: 'percentage', value: 20, minOrder: 600, maxDiscount: 150, usageCount: 200, status: 'inactive', expiresAt: '2023-12-31' },
];

const initialState: PromotionsState = {
  items: mockCoupons,
  loading: false,
};

const promotionsSlice = createSlice({
  name: 'promotions',
  initialState,
  reducers: {
    addCoupon: (state, action: PayloadAction<Coupon>) => {
      state.items.push(action.payload);
    },
    updateCoupon: (state, action: PayloadAction<Coupon>) => {
      const index = state.items.findIndex(c => c.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteCoupon: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(c => c.id !== action.payload);
    },
    toggleCouponStatus: (state, action: PayloadAction<string>) => {
      const coupon = state.items.find(c => c.id === action.payload);
      if (coupon) coupon.status = coupon.status === 'active' ? 'inactive' : 'active';
    },
  },
});

export const { addCoupon, updateCoupon, deleteCoupon, toggleCouponStatus } = promotionsSlice.actions;
export default promotionsSlice.reducer;
