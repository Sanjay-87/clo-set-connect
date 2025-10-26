import {
    FormControl,
    MenuItem,
    Select,
    type SelectChangeEvent,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setSortBy } from "../app/slice";
import type { RootState } from "../app/store";

const SortByDropdown = () => {
    const sortBy = useSelector((state: RootState) => state.content.sortBy);
    const dispatch = useDispatch();

    const handleChange = (event: SelectChangeEvent) => {
        dispatch(setSortBy(event.target.value));
    };

    return (
        <div className="sortby-dropdown">
            <p>Sort by</p>

            <FormControl variant="standard" sx={{ m: 1, minWidth: 130 }}>
                <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={sortBy}
                    onChange={handleChange}
                    sx={{
                        color: "white",
                        padding: '0 4px',
                        ".MuiSelect-icon": { color: "white" },
                        "&:before": { borderBottom: "1px solid white" },
                        "&:after": { borderBottom: "2px solid white" },
                        "&:hover:not(.Mui-disabled):before": {
                            borderBottom: "1px solid white",
                        },
                    }}
                    MenuProps={{
                        PaperProps: {
                            sx: {
                                backgroundColor: "#36363c",
                                color: "white",
                            },
                        },
                    }}
                >
                    <MenuItem value={'relevance'}>Relevance</MenuItem>
                    <MenuItem value={'higherPrice'}>Higher Price</MenuItem>
                    <MenuItem value={'lowerPrice'}>Lower Price</MenuItem>
                </Select>
            </FormControl>
        </div>
    );
};

export default SortByDropdown;
