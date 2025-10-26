import searchIcon from "../assets/search.svg";

const SearchBar = () => {
    return (
        <div className="search-bar">
            <form autoComplete="off" className="search-input">
                <input
                    id="search"
                    placeholder="Find the items you’re looking for"
                    className="search-input"
                    // value=""
                />
            </form>
            <img src={searchIcon} alt="search" />
        </div>
    );
};

export default SearchBar;
