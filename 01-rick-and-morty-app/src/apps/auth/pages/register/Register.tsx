import {
  type SxProps,
  TextField,
  Button,
  styled,
  Typography,
  Box,
  Container,
} from '@mui/material';

import { Link } from 'react-router';
import { signInPath } from '../auth.routes';

import useRegisterForm from '../../hooks/useRegisterForm';

const FormStyle = styled('form')(() => ({
  marginTop: 200,
  display: 'flex',
  flexDirection: 'column',
}));

const TextFieldStyle: SxProps = {
  outline: 'none',
  border: 'none',
  borderRadius: '10px',
  fontSize: 15,
  backgroundColor: '#b7edff2f',
  '& .MuiOutlinedInput-notchedOutline': {
    border: 'none',
    outline: 'none',
  },
  '& .MuiOutlinedInput-input': {
    color: '#e0d1d1ff',
  },
  '& .MuiOutlinedInput-input:focus': {
    color: '#ffdfdfff',
  },
};

const textFieldContainer: SxProps = {
  display: 'flex',
  flexDirection: 'column',
  gap: 1,
  marginBottom: 1,
};

const errorStyle: React.CSSProperties = {
  color: '#fc5252ff',
  fontSize: 12,
};

const Register = (): React.ReactElement => {
  const {
    state,
    switchIsTouch,
    action,
    isPending,
    generalError,
    isComplete,
    updateField,
  } = useRegisterForm();

  const handlerOnSubmit = (evt: React.FormEvent<HTMLFormElement>): void => {
    evt.preventDefault();
    evt.stopPropagation();

    const form = evt.currentTarget;

    const formData = new FormData(form);
    action(formData);
  };

  return (
    <Container sx={{ marginTop: 10 }}>
      <Typography
        variant="h1"
        sx={{
          color: '#eee',
          fontSize: 50,
          textAlign: 'center',
          marginBottom: 3,
        }}
      >
        Registro
      </Typography>

      <FormStyle onSubmit={handlerOnSubmit}>
        <Box sx={textFieldContainer}>
          <TextField
            sx={TextFieldStyle}
            variant="outlined"
            name="username"
            placeholder="Usuario"
            value={state.data.username.value}
            onChange={(e) => updateField('username', e.target.value)}
            onFocus={() => switchIsTouch('username')}
          />
          <span style={errorStyle}>{state.data.username.error}</span>
        </Box>

        <Box sx={textFieldContainer}>
          <TextField
            sx={TextFieldStyle}
            variant="outlined"
            name="lastName"
            placeholder="Apellido"
            value={state.data.lastName.value}
            onChange={(e) => updateField('lastName', e.target.value)}
            onFocus={() => switchIsTouch('lastName')}
          />
          <span style={errorStyle}>{state.data.lastName.error}</span>
        </Box>

        <Box sx={textFieldContainer}>
          <TextField
            sx={TextFieldStyle}
            variant="outlined"
            name="password"
            placeholder="Contrasena"
            type="password"
            onChange={(e) => updateField('password', e.target.value)}
            value={state.data.password.value}
            onFocus={() => switchIsTouch('password')}
          />
          <span style={errorStyle}>{state.data.password.error}</span>
        </Box>

        <Box sx={textFieldContainer}>
          <TextField
            sx={TextFieldStyle}
            variant="outlined"
            name="email"
            placeholder="Correo Electronico"
            value={state.data.email.value}
            onChange={(e) => updateField('email', e.target.value)}
            onFocus={() => switchIsTouch('email')}
          />
          <span style={errorStyle}>{state.data.email.error}</span>
        </Box>

        <Box sx={textFieldContainer}>
          <TextField
            sx={TextFieldStyle}
            variant="outlined"
            name="phoneNumber"
            placeholder="Numero Telefonico"
            value={state.data.phoneNumber.value}
            onChange={(e) => updateField('phoneNumber', e.target.value)}
            onFocus={() => switchIsTouch('phoneNumber')}
          />
          <span style={errorStyle}>{state.data.phoneNumber.error}</span>
        </Box>

        <Box
          sx={{
            ...textFieldContainer,
            marginTop: 1,
          }}
        >
          <Button
            type="submit"
            variant="contained"
            loading={isPending}
            disabled={!isComplete}
          >
            {isPending ? 'Registrado' : 'Registrar'}
          </Button>

          <Box sx={{ display: 'flex', justifyContent: 'space-evenly', marginTop: 1 }}>
            <Link style={{ color: '#eee', textDecoration: 'none' }} to={signInPath.path!}>
              Ya tengo una cuenta
            </Link>
            <Link style={{ color: '#eee', textDecoration: 'none' }} to={signInPath.path!}>
              Olvidé mi contraseña
            </Link>
          </Box>
        </Box>

        <span style={errorStyle}>{generalError}</span>
      </FormStyle>
    </Container>
  );
};

export default Register;
