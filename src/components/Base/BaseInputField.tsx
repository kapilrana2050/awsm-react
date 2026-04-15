import React, { useId } from 'react';
import { TextFieldProps } from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import Box from '@mui/material/Box';
import FormHelperText from '@mui/material/FormHelperText';
import { InputAdornment } from '@mui/material';
import StyledTextField from './styled/StyledTextField';

type CustomProps = {
  startIcon?: React.ReactElement;
  endIcon?: React.ReactElement;
  endIconEvents?: { onClick: () => void };
  inlineLabel?: boolean;
  trim?: boolean;
  'data-testid'?: string;
};

type BaseInputFieldProps = TextFieldProps & CustomProps;

const BaseInputField = (props: BaseInputFieldProps) => {
  const {
    label,
    inlineLabel = false,
    id: providedId,
    helperText,
    error,
    sx,
    required,
    startIcon,
    endIcon,
    value,
    onChange,
    slotProps,
    endIconEvents,
    trim = false,
    'data-testid': dataTestId,
    revalidate: _revalidate,
    ...inputProps
  } = props as BaseInputFieldProps & { revalidate?: unknown };

  const autoId = useId();
  const inputId = providedId || autoId;
  const htmlInput = slotProps?.htmlInput;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (trim && onChange) {
      const trimmedEvent = {
        ...event,
        target: {
          ...event.target,
          value: event.target.value.trim(),
        },
      };
      onChange(trimmedEvent as React.ChangeEvent<HTMLInputElement>);
    } else if (onChange) {
      onChange(event);
    }
  };

  return (
    <Box sx={sx} data-testid={dataTestId}>
      {label && !inlineLabel && (
        <InputLabel
          htmlFor={inputId}
          error={error}
          required={required}
          sx={{
            mb: 1,
            fontSize: '0.875rem',
            fontWeight: 400,
            ...(error && { color: (theme) => theme.palette.error.main }),
            '& .MuiInputLabel-asterisk': {
              color: 'red',
            },
          }}
        >
          {label}
        </InputLabel>
      )}

      <StyledTextField
        id={inputId}
        hiddenLabel
        error={error}
        value={value}
        label={inlineLabel ? label : undefined}
        required={inlineLabel ? required : false}
        onChange={handleChange}
        sx={{ py: 0 }}
        slotProps={{
          htmlInput: htmlInput,
          input: {
            startAdornment: startIcon ? (
              <InputAdornment
                sx={{
                  mr: 1,
                  ...(inputProps.multiline && { alignSelf: 'flex-start', mt: 1 }),
                }}
                position="start"
              >
                {startIcon}
              </InputAdornment>
            ) : (
              ''
            ),
            endAdornment: endIcon ? (
              <InputAdornment sx={{ ml: 1 }} position="end" {...endIconEvents}>
                {endIcon}
              </InputAdornment>
            ) : (
              ''
            ),
          },
        }}
        {...inputProps}
      />

      {helperText && (
        <FormHelperText error={error} sx={{ marginLeft: 0 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
};

export default BaseInputField;
