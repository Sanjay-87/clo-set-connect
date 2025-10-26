import ContentFilter from "./components/ContentFilter";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SortByDropdown from "./components/SortByDropdown";
import ContentsList from "./components/ContentsList";
import "./App.scss";

function App() {

    return (
        <div className="app-container">
            <Header />
            <SearchBar />
            <ContentFilter />
            <SortByDropdown />
            <ContentsList/>
        </div>
    );
}

export default App;
