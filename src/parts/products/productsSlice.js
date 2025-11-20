import { client } from '@/api/client';
// import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  status: 'idle',
  error: null,
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await client.get('/fakeServer/products');
  return response.data;
});

export const addProduct = createAsyncThunk('products/addProduct', async (newProduct) => {
  const response = await client.post('/fakeServer/products', newProduct);
  return response.data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // productAdded: {
    //   reducer(state, action) {
    //     state.products.push(action.payload);
    //   },
    //   prepare(title, desc, price, amount, sellerId) {
    //     // принимаем отдельные аргументы
    //     return {
    //       // делаем из них объект
    //       payload: {
    //         id: nanoid(),
    //         title,
    //         desc,
    //         price,
    //         amount,
    //         seller: sellerId,
    //         reactions: {
    //           good: 0,
    //           soso: 0,
    //           bad: 0,
    //         },
    //       },
    //     };
    //   },
    // },

    productUpdated(state, action) {
      const { id, title, desc, price, amount } = action.payload;
      const desiredProduct = state.products.find((product) => product.id === id);
      if (desiredProduct) {
        desiredProduct.title = title;
        desiredProduct.desc = desc;
        desiredProduct.price = price;
        desiredProduct.amount = amount;
      }
    },

    reactionClicked(state, action) {
      const { productId, reaction } = action.payload;
      const currentProduct = state.products.find((prod) => prod.id === productId);
      if (currentProduct) {
        currentProduct.reactions[reaction] += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.status = 'pending';
      state.error = null;
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = 'succeded';
      state.products = action.payload;
    });

    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
    });

    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.products.push(action.payload);
    });
  },
});

// export const { productAdded, productUpdated, reactionClicked } = productsSlice.actions;
export const { productUpdated, reactionClicked } = productsSlice.actions;

export default productsSlice.reducer;

export const selectAllProducts = (state) => state.products.products;
//первый products=название слайса, второй products - название массива продуктов

export const selectProductById = (state, productId) =>
  state.products.products.find((product) => product.id === productId);

export const selectProductStatus = (state) => state.products.status;

export const selectError = (state) => state.products.error;
