import MuiSlider from "@mui/material/Slider";

interface SliderProps {
    range: number[];
    onChange: (event: Event, value: number | number[]) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
}

const Slider: React.FC<SliderProps> = ({
    range,
    onChange,
    min = 0,
    max = 100,
    step,
    disabled,
}) => {
    return (
        <div className={`slider ${disabled ? "slider-disabled" : ""}`}>
            <p className="slider-text">
                $ {range[0]}
                {range[0] >= max && "+"}
            </p>{" "}
            <MuiSlider
                value={range}
                className="price-slider"
                onChange={onChange}
                valueLabelDisplay="auto"
                min={min}
                max={max}
                step={step}
                sx={{
                    color: "#0d737d",
                    height: "4px",
                    "& .MuiSlider-thumb": {
                        backgroundColor: "white",
                        width: "16px",
                        height: "16px",
                        cursor: "grab",
                        "&:active": {
                            cursor: "grabbing",
                        },
                    },

                    "& .MuiSlider-track": {
                        backgroundColor: "#0d737d",
                        height: "4px",
                    },
                    "& .MuiSlider-rail": {
                        backgroundColor: "#5f5f68",
                        height: "6px",
                    },
                }}
            />
            <p className="slider-text">
                $ {range[1]}
                {range[1] >= max && "+"}
            </p>
        </div>
    );
};

export default Slider;
