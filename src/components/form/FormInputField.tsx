import { TextFieldProps } from '@mui/material/TextField';
import BaseInputField from '../Base/BaseInputField';

type CustomProps = {
  startIcon?: React.ReactElement;
  endIcon?: React.ReactElement;
  endIconEvents?: { onClick: () => void };
  noBottomMargin?: boolean;
  inlineLabel?: boolean;
  readOnly?: boolean;
};

type FormInputFieldProps = TextFieldProps & CustomProps;

export default function FormInputField(props: FormInputFieldProps) {
  const { sx, noBottomMargin, inlineLabel, ...rest } = props;
  return (
    <BaseInputField
      fullWidth
      className="w-full"
      sx={{
        marginBottom: noBottomMargin ? 0 : 3, ...(sx || {}),
        '& .MuiInputLabel-asterisk': {
          color: 'red',
        },
      }}
      slotProps={{
        htmlInput: {
          sx: { paddingBlock: 1.1, paddingLeft: 1.2 },
          readOnly: props.readOnly,
        },
      }}
      size="small"
      inlineLabel={inlineLabel}
      {...rest}
    />
  );
}
