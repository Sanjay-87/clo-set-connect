import { useDispatch, useSelector } from "react-redux";
import { setSearchText } from "../app/slice";
import searchIcon from "../assets/search.svg";
import clearIcon from "../assets/clear.svg";
import type { RootState } from "../app/store";

const SearchBar = () => {
    const dispatch = useDispatch();
    const searchText = useSelector(
        (state: RootState) => state.content.searchText
    );

    const handleChange = (e: React.FormEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;
        dispatch(setSearchText(value));
    };

    const handleClear = () => {
        dispatch(setSearchText(""));
    };

    return (
        <div className="search-bar">
            <form autoComplete="off" className="search-input">
                <input
                    id="search"
                    placeholder="Find the items you’re looking for"
                    className="search-input"
                    onChange={handleChange}
                    value={searchText}
                />
            </form>
            {searchText && (
                <img
                    src={clearIcon}
                    alt="clear"
                    onClick={handleClear}
                    width={24}
                    height={24}
                    style={{ cursor: "pointer" }}
                />
            )}
            <img src={searchIcon} alt="search" />
        </div>
    );
};

export default SearchBar;
