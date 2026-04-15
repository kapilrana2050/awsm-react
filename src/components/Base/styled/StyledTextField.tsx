import { styled, TextField } from '@mui/material';

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    // borderRadius: 0,
    backgroundColor: "#fff",
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    '&:hover:not(.Mui-disabled, .Mui-error):before': {
      borderBottom: 'none'
    },
    '&.Mui-focused:after': {
      borderBottom: 'none'
    },
    '&:hover': {
      backgroundColor: 'transparent',
      borderColor: theme.palette.primary.main
    },
    '&.Mui-focused': {
      boxShadow: 'none',
      backgroundColor: 'transparent',
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: 1
      }
    },
    '&.Mui-disabled': {
      backgroundColor: theme.palette.action.disabledBackground
    },
    '&.Mui-error': {
      borderColor: theme.palette.error.main
    }
  },
  '& .MuiInputBase-input': {
    // height: DEFAULT_INPUT_HEIGHT,
    '&::placeholder': {
      opacity: 0.5
    }
  },
  '& .MuiSelect-select': {
    // height: DEFAULT_INPUT_HEIGHT,
    backgroundColor: 'inherit'
  },
  '& .MuiMenu-list .MuiMenuItem-root.Mui-disabled': {
    color: 'rgba(0,0,0,0.38)',
    opacity: 0.5
  },
  '& .MuiFormHelperText-root': {
    marginLeft: 2
  }
}));

export default StyledTextField;
