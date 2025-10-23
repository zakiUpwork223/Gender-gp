import React, { ChangeEvent, FC } from "react";
import {
  Box,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  InputAdornment,
  OutlinedInput,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";

interface InputProps {
  type: "text" | "number" | "email" | "password" | "date" | "select";
  label?: string;
  value?: string | number;
  name?: string;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  onChangeInput?: (e: ChangeEvent<HTMLInputElement>) => void;
  onChangeSelect?: (e: SelectChangeEvent<string>) => void;
  onKeyPress?: (e: any) => void;
  sx?: Object;
  options?: Array<{ value: string | number; label: string }>;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  placeholderSx?: Object;
  labelSx?: Object;
}

const GenericInput: FC<InputProps> = ({
  type,
  label,
  value,
  name,
  placeholder,
  error,
  disabled,
  onChangeInput,
  onChangeSelect,
  onKeyPress,
  sx,
  options = [],
  startAdornment,
  endAdornment,
  placeholderSx,
  labelSx,
}) => {
  return (
    <Box className="input-wrapper" sx={{ width: "100%" }}>
      {label && (
        <Typography
          color="inherit"
          display="block"
          component="label"
          fontSize="12px"
          htmlFor={label}
          sx={labelSx}
        >
          {label}
        </Typography>
      )}
      <Box sx={sx}>
        {type === "select" ? (
          <FormControl fullWidth>
            <InputLabel id={label}></InputLabel>
            <Select
              labelId={label}
              value={value as string}
              name={name}
              onChange={onChangeSelect}
              disabled={disabled}
              displayEmpty
              sx={{ height: "40px", display: "flex", alignItems: "center", fontSize:"inherit" }}
            >
              <MenuItem value="" disabled>
                {placeholder}
              </MenuItem>
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <OutlinedInput
            type={type}
            onKeyPress={onKeyPress}
            id={label}
            value={value}
            name={name}
            placeholder={placeholder}
            onChange={onChangeInput}
            disabled={disabled}
            startAdornment={startAdornment}
            endAdornment={endAdornment}
            sx={{
              width: "100%",
              height: "40px",
              padding: "0px 5px",
              // color: "#B9B9B9",
              fontSize:"inherit",
              "&::placeholder": placeholderSx,
              ...placeholderSx,
            }}
          />
        )}
      </Box>
      {error && (
        <Typography color="error">
          GenericInput field can't be empty!
        </Typography>
      )}
    </Box>
  );
};

export default GenericInput;
