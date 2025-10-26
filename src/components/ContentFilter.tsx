import { Button, FormControl, FormGroup } from "@mui/material";
import Checkbox from "./Checkbox";
import Slider from "./Slider";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { resetPriceFilter, setPriceOption, setPriceRange, type PriceOptionKey } from "../app/slice";

const ContentFilter = () => {
    const priceRange = useSelector((state: RootState) => state.content.priceRange);
    const priceOption = useSelector((state: RootState) => state.content.priceOption);

    const dispatch = useDispatch();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(
            setPriceOption({
                name: event.target.name as PriceOptionKey,
                checked: event.target.checked,
            })
        );
    };

    const handleSlider = (_: Event, newValue: number | number[]) => {
        dispatch(setPriceRange(newValue as number[]));
    };

    const handleReset = () => {
        dispatch(resetPriceFilter());
    }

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
                    min={0}
                    max={999}
                    disabled={!paid}
                />
            </div>
            <Button
                onClick={handleReset}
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
