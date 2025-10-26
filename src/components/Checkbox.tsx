import { FormControlLabel } from "@mui/material";
import MuiCheckbox from "@mui/material/Checkbox";

interface CheckboxProps {
    isChecked?: boolean;
    label: string;
    onChange: (e: any) => void;
    size?: "small" | "medium" | "large";
    name: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
    isChecked = false,
    label,
    onChange,
    size = "small",
    name,
}) => {
    return (
        <FormControlLabel
            id="checkbox"
            control={
                <MuiCheckbox
                    checked={isChecked}
                    onChange={onChange}
                    name={name}
                    size={size}
                    disableRipple
                    sx={{
                        cursor: "pointer",
                        padding: 0,
                        "& .MuiSvgIcon-root": {
                            width: 12,
                            height: 12,
                            color: "#47474e",
                            backgroundColor: "#47474e",
                            border: "1px solid #5f5f68",
                            borderRadius: "2px",
                        },
                        "&.Mui-checked .MuiSvgIcon-root": {
                            width: 18,
                            height: 18,
                            color: "#42cddd",
                            border: "none",
                            backgroundColor: "transparent",
                            fontSize: "48px",
                            marginLeft: "-2px",
                            marginRight: "-2px",
                        },
                    }}
                />
            }
            label={label}
            classes={{
                label: "checkbox-label",
            }}
        />
    );
};

export default Checkbox;
