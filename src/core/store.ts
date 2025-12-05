import { createSlice } from '@reduxjs/toolkit';
import { Book } from './types';
import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux"

type BookState = {
  books: Book[];
}

const initialState: BookState = {
  books: []
}
export const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.books.push(action.payload);
    },
    updateBook: (state, action) => {
      state.books = state.books.map(book => book.id === action.payload.id ? action.payload : book);
    },
    removeBook: (state, action) => {
      state.books = state.books.filter(book => book.id !== action.payload);
    },
    setBooks: (state, action) => {
      state.books = action.payload;
    }
  }
})

export const store = configureStore({
  reducer: {
    books: bookSlice.reducer
  }
})
export const { addBook, updateBook, removeBook, setBooks } = bookSlice.actions;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
