import { useState } from "react";
import { Button, FormControl, FormGroup } from "@mui/material";
import Checkbox from "./Checkbox";
import Slider from "./Slider";

const ContentFilter = () => {
    const [priceRange, setPriceRange] = useState([100, 500]);

    const [priceOption, setPriceOption] = useState({
        paid: true,
        free: false,
        viewOnly: false,
    });

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPriceOption({
            ...priceOption,
            [event.target.name]: event.target.checked,
        });
    };

    const handleSlider = (_: Event, newValue: number | number[]) => {
        setPriceRange(newValue as number[]);
    };

    const { paid, free, viewOnly } = priceOption;

    return (
        <div className="content-filter">
            <div className="filter-box">
                <p className="title">Pricing Option</p>
                <FormControl sx={{ m: 2 }}>
                    <FormGroup
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            gap: "10px",
                        }}
                    >
                        <Checkbox
                            isChecked={paid}
                            name="paid"
                            label="Paid"
                            onChange={handleChange}
                        />
                        <Checkbox
                            isChecked={free}
                            name="free"
                            label="Free"
                            onChange={handleChange}
                        />
                        <Checkbox
                            isChecked={viewOnly}
                            name="viewOnly"
                            label="View Only"
                            onChange={handleChange}
                        />
                    </FormGroup>
                </FormControl>
                <Slider
                    range={priceRange}
                    onChange={handleSlider}
                    leftText="$0"
                    rightText="$999+"
                    min={0}
                    max={1000}
                    disabled={!paid}
                />
            </div>
            <Button
                variant="text"
                size="small"
                sx={{
                    color: "#e7e7e8",
                    fontWeight: 600,
                    "&:focus": {
                        outline: "none",
                        boxShadow: "none",
                    },
                }}
            >
                RESET
            </Button>
        </div>
    );
};

export default ContentFilter;
