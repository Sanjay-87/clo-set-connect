import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { fetchContents } from "../api";
import { PricingOption } from "../constants";
import useDebounce from "./useDebounce";

const useContentFilter = () => {
    const data = useSelector((state: RootState) => state.content.data);
    const searchText = useSelector(
        (state: RootState) => state.content.searchText
    );
    const priceOption = useSelector(
        (state: RootState) => state.content.priceOption
    );
    const priceRange = useSelector(
        (state: RootState) => state.content.priceRange
    );
    const sortBy = useSelector((state: RootState) => state.content.sortBy);

    const hasFetched = useRef(false);

    const fetchData = useCallback(async () => {
        await fetchContents();
    }, []);

    useEffect(() => {
        if (!hasFetched.current && data?.length < 1) {
            hasFetched.current = true;
            fetchData();
        }
    }, [data, fetchData]);

    const debouncedSearchText = useDebounce(searchText, 300);
    const debouncedPriceRange = useDebounce(priceRange, 300);

    const filteredContent = useMemo(() => {
        if (!data) return [];
        let filtered = data.filter((item) => {
            // 1. Filter by search text
            const targetString = item.title || item.creator || "";
            const matchesSearch = debouncedSearchText
                ? targetString
                      .toLowerCase()
                      .includes(debouncedSearchText.toLowerCase())
                : true;

            // 2. Filter by price option
            const allFalse =
                !priceOption.paid && !priceOption.free && !priceOption.viewOnly;

            if (allFalse) return matchesSearch;

            // else, filter based on priceOption
            let matchesPrice = false;
            switch (item.pricingOption) {
                case PricingOption.PAID:
                    matchesPrice = priceOption.paid;
                    break;
                case PricingOption.FREE:
                    matchesPrice = priceOption.free;
                    break;
                case PricingOption.VIEW_ONLY:
                    matchesPrice = priceOption.viewOnly;
                    break;
                default:
                    matchesPrice = false;
            }

            // 3. Filter by priceRange
            let matchesPriceRange = true;
            if (
                priceOption.paid &&
                item.price != null &&
                item.pricingOption === PricingOption.PAID
            ) {
                matchesPriceRange =
                    item.price >= debouncedPriceRange[0] &&
                    (item.price <= debouncedPriceRange[1] || item.price > 999);
            }

            return matchesSearch && matchesPrice && matchesPriceRange;
        });

        // 4. Sort content
        if (sortBy === "higherPrice") {
            filtered = [...filtered].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        } else if (sortBy === "lowerPrice") {
            filtered = [...filtered].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        }

        return filtered;
    }, [
        data,
        debouncedSearchText,
        priceOption.paid,
        priceOption.free,
        priceOption.viewOnly,
        debouncedPriceRange,
        sortBy,
    ]);

    return [filteredContent];
};

export default useContentFilter;
