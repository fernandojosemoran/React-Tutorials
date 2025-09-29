/* eslint-disable no-unused-vars */

import { Autocomplete, TextField } from '@mui/material';

type Params = {
  placeholder: string;
  text: string;
  width: number;
  options: string[];
  textChangeEvent?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  comboBoxChangeEvent?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  title?: string;
};

export default function Filter(props: Params): React.ReactElement {
  const { textChangeEvent = (): void => {}, comboBoxChangeEvent = (): void => {} } =
    props;

  return (
    <>
      <Autocomplete
        disablePortal
        autoHighlight
        value={props.text}
        inputValue={props.text}
        onChange={(event) =>
          comboBoxChangeEvent(event as React.ChangeEvent<HTMLInputElement>)
        }
        filterSelectedOptions
        options={props.options}
        sx={{
          width: props.width,
          '& .MuiAutocomplete-popper': {
            // border: '1px solid blue',
            // backgroundColor: 'lightgray',
          },
        }}
        autoComplete={true}
        autoCorrect={'hello word'}
        title={props.title}
        renderInput={(params) => (
          <TextField
            onChange={(event) =>
              textChangeEvent(event as React.ChangeEvent<HTMLInputElement>)
            }
            variant="standard"
            {...params}
            label={props.placeholder}
            // sx={{
            //   '& .MuiInputBase-input': {
            //     color: 'skyblue',
            //   },
            //   '& .MuiInputLabel-root': {
            //     color: 'skyblue',
            //   },
            //   '& .MuiInputLabel-root.Mui-focused': {
            //     color: 'skyblue',
            //   },
            //   '& .MuiInput-underline:before': {
            //     borderBottomColor: 'skyblue',
            //   },
            //   '& .MuiInput-underline:after': {
            //     borderBottomColor: 'skyblue',
            //   },
            //   '& .MuiAutocomplete-clearIndicator': {
            //     color: 'skyblue',
            //   },
            //   '& .MuiAutocomplete-popupIndicator': {
            //     color: 'skyblue',
            //   },
            //   '& .MuiAutocomplete-popper': {
            //     backgroundColor: 'yellow',
            //   },
            // }}
          />
        )}
      />
    </>
  );
}
