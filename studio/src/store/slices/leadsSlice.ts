import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Lead } from '@/lib/types';
import * as api from '@/lib/api';

interface LeadsState {
    items: Lead[];
    loading: boolean;
    error: string | null;
}

const initialState: LeadsState = {
    items: [],
    loading: false,
    error: null,
};

export const fetchLeads = createAsyncThunk('leads/fetchLeads', async () => {
    const response = await api.fetchLeads();
    return response;
});

const leadsSlice = createSlice({
    name: 'leads',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchLeads.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLeads.fulfilled, (state, action: PayloadAction<Lead[]>) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchLeads.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch leads';
            });
    },
});

export default leadsSlice.reducer;
