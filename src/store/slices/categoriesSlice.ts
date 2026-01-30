import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'https://api.brundhavanamdesifoods.com';

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  products: number;
}

interface CategoriesState {
  items: Category[];
  loading: boolean;
  error: string | null;
}

// Async thunks for API calls
export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    const data = await response.json();
    return data;
  }
);

export const createCategory = createAsyncThunk(
  'categories/createCategory',
  async (categoryData: { name: string; description: string; image: File | string }) => {
    const formData = new FormData();
    formData.append('CATEGORY_NAME', categoryData.name);
    formData.append('CATEGORY_DESCRIPTION', categoryData.description);
    if (categoryData.image instanceof File) {
      formData.append('CATEGORY_IMAGE', categoryData.image);
    }

    const response = await fetch(`${API_BASE_URL}/categories/create`, {
      method: 'POST',
      credentials: "include",
      body: formData,
    });
    
    if (!response.ok) throw new Error('Failed to create category');
    const data = await response.json();
    return data;
  }
);

export const updateCategoryAsync = createAsyncThunk(
  'categories/updateCategory',
  async ({ id, categoryData }: { id: string; categoryData: Partial<Category> }) => {
    const response = await fetch(`${API_BASE_URL}/categories/update/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        LATEST_CATEGORY: categoryData
      }),
    });
    
    if (!response.ok) throw new Error('Failed to update category');
    const data = await response.json();
    return data;
  }
);

export const deleteCategoryAsync = createAsyncThunk(
  'categories/deleteCategory',
  async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/categories/delete/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) throw new Error('Failed to delete category');
    return id;
  }
);

const initialState: CategoriesState = {
  items: [],
  loading: false,
  error: null,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch categories
    builder.addCase(fetchCategories.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch categories';
    });

    // Create category
    builder.addCase(createCategory.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createCategory.fulfilled, (state, action) => {
      state.loading = false;
      state.items.push(action.payload);
    });
    builder.addCase(createCategory.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to create category';
    });

    // Update category
    builder.addCase(updateCategoryAsync.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateCategoryAsync.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.items.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    });
    builder.addCase(updateCategoryAsync.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to update category';
    });

    // Delete category
    builder.addCase(deleteCategoryAsync.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(deleteCategoryAsync.fulfilled, (state, action) => {
      state.loading = false;
      state.items = state.items.filter(c => c.id !== action.payload);
    });
    builder.addCase(deleteCategoryAsync.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to delete category';
    });
  },
});

export const { clearError } = categoriesSlice.actions;
export default categoriesSlice.reducer;