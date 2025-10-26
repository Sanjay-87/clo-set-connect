import MuiSlider from "@mui/material/Slider";

interface SliderProps {
    range: number[];
    onChange: (event: Event, value: number | number[]) => void;
    min?: number;
    max?: number;
    step?: number;
    leftText?: string;
    rightText?: string;
    disabled?: boolean;
}

const Slider: React.FC<SliderProps> = ({
    range,
    onChange,
    min,
    max,
    step,
    leftText,
    rightText,
    disabled,
}) => {
    return (
        <div className={`slider ${disabled ? "slider-disabled" : ""}`}>
            {leftText && <p className="slider-text">{leftText}</p>}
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
            {rightText && <p className="slider-text">{rightText}</p>}
        </div>
    );
};

export default Slider;
