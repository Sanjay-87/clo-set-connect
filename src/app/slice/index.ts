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
    searchText: string;
    priceOption: {
        paid: boolean;
        free: boolean;
        viewOnly: boolean;
    };
    priceRange: number[];
    sortBy: string;
}

const initialState: ContentState = {
    data: [],
    searchText: "",
    priceOption: {
        paid: false,
        free: false,
        viewOnly: false,
    },
    priceRange: [100, 500],
    sortBy: "relevance",
};

export type PriceOptionKey = keyof ContentState["priceOption"];
interface PriceOptionPayload {
    name: PriceOptionKey;
    checked: boolean;
}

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
        setSearchText: (state: ContentState, action: PayloadAction<string>) => {
            state.searchText = action.payload ?? "";
        },
        setPriceOption: (
            state: ContentState,
            action: PayloadAction<PriceOptionPayload>
        ) => {
            const { name, checked } = action.payload;
            state.priceOption[name] = checked;
        },
        setPriceRange: (
            state: ContentState,
            action: PayloadAction<number[]>
        ) => {
            state.priceRange = action.payload;
        },
        setSortBy: (state: ContentState, action: PayloadAction<string>) => {
            state.sortBy = action.payload;
        },
        resetPriceFilter: (state: ContentState) => {
            state.priceOption = initialState.priceOption;
            state.priceRange = initialState.priceRange;
        },
    },
});

export const {
    setContents,
    setSearchText,
    setPriceOption,
    setPriceRange,
    setSortBy,
    resetPriceFilter,
} = contentSlice.actions;

export default contentSlice.reducer;
