import { ThunkDispatch, configureStore } from "@reduxjs/toolkit";
import { AnyAction, combineReducers } from "redux";

import baseSlice from "./slices/slice";

export const rootReducer = combineReducers({
	response: baseSlice,
});

export const store = configureStore({
	reducer: rootReducer,
});

export type AppDispatch = ThunkDispatch<[], void, AnyAction>;

