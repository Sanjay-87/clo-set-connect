import {
    FormControl,
    MenuItem,
    Select,
    type SelectChangeEvent,
} from "@mui/material";
import { useState } from "react";

const SortByDropdown = () => {
    const [value, setValue] = useState("10");

    const handleChange = (event: SelectChangeEvent) => {
        setValue(event.target.value);
    };

    return (
        <div className="sortby-dropdown">
            <p>Sort by</p>

            <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={value}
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
                    <MenuItem value={10}>Relevance</MenuItem>
                    <MenuItem value={20}>Higher Price</MenuItem>
                    <MenuItem value={30}>Lower Price</MenuItem>
                </Select>
            </FormControl>
        </div>
    );
};

export default SortByDropdown;
