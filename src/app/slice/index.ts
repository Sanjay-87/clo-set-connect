import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type PricingOptionType = 0 | 1 | 2;

export interface ContentItem {
    id: string;
    title: string;
    creator: string;
    imagePath: string;
    price: number;
    pricingOption: PricingOptionType;
}


interface ContentState {
    data: ContentItem[];
}

const initialState: ContentState = {
    data: [],
};

export const contentSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        setContents: (
            state: ContentState,
            action: PayloadAction<ContentItem[]>
        ) => {
            state.data = action.payload;
        },
    },
});

export const { setContents } = contentSlice.actions;

export default contentSlice.reducer;
