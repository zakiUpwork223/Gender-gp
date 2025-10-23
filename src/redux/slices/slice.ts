import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../BaseClass";
import { ResponseInterface } from "../interface";
import { ApiEndpoints } from "../endpoints";

const initialState = {
	isLoading: <boolean | null>null,
	data: []
};

export const response = createAsyncThunk("response/get", async (data: ResponseInterface, thunkAPI) => {
	try {
		const url = `${ApiEndpoints.response(data.email)}`
		const resp = await api.get<any>(`${url}`);
		return resp;
	} catch (error: any) {
		return thunkAPI.rejectWithValue(error.response.data);
	}
});
const baseSlice = createSlice({
	name: "base-slice",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(response.pending, (state) => {
				state.isLoading = true;
			})
			.addCase(response.fulfilled, (state, action) => {
				state.isLoading = false;
				state.data = action.payload
			})
			.addCase(response.rejected, (state) => {
				state.isLoading = false;
				state.data = []
			})
	},
});

export default baseSlice.reducer;
