import { useCallback, useEffect, useRef } from "react";
import { fetchContents } from "./api";
import ContentFilter from "./components/ContentFilter";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SortByDropdown from "./components/SortByDropdown";
import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import "./App.scss";
import ContentsList from "./components/ContentsList";

function App() {
    const data = useSelector((state: RootState) => state.content.data);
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

    return (
        <div className="app-container">
            <Header />
            <SearchBar />
            <ContentFilter />
            <SortByDropdown />
            {data?.length > 0 && <ContentsList contents={data} />}
        </div>
    );
}

export default App;
