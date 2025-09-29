import {
  type SxProps,
  TextField,
  Button,
  styled,
  Typography,
  Box,
  Container,
  Alert,
} from '@mui/material';

import { Link } from 'react-router';
import { registerPath } from '../auth.routes';

import useSignInForm from '../../hooks/useSignInForm';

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

const SignIn = (): React.ReactElement => {
  const {
    state,
    switchIsTouch,
    action,
    isPending,
    isComplete,
    updateField,
    authenticateUser,
    isAuthenticated,
  } = useSignInForm();

  const handlerOnSubmit = (evt: React.FormEvent<HTMLFormElement>): void => {
    evt.preventDefault();
    evt.stopPropagation();

    const form = evt.currentTarget;

    const formData = new FormData(form);
    action(formData);

    setTimeout(() => authenticateUser(), 2000);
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
        Inicio de sesión
      </Typography>

      <FormStyle onSubmit={handlerOnSubmit}>
        <Box sx={textFieldContainer}>
          <TextField
            sx={TextFieldStyle}
            variant="outlined"
            name="username"
            placeholder="Nombre de usuario"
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
            name="password"
            placeholder="Contrasena"
            type="password"
            onChange={(e) => updateField('password', e.target.value)}
            value={state.data.password.value}
            onFocus={() => switchIsTouch('password')}
          />
          <span style={errorStyle}>{state.data.password.error}</span>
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
            Iniciar sesión
          </Button>

          <Box sx={{ display: 'flex', justifyContent: 'space-evenly', marginTop: 1 }}>
            <Link
              style={{ color: '#eee', textDecoration: 'none' }}
              to={registerPath.path!}
            >
              No tengo una cuenta
            </Link>
            <Link
              style={{ color: '#eee', textDecoration: 'none' }}
              to={registerPath.path!}
            >
              Olvidé mi contraseña
            </Link>
          </Box>
        </Box>

        {isAuthenticated.error && <Alert severity="error">{isAuthenticated.error}</Alert>}
      </FormStyle>
    </Container>
  );
};

export default SignIn;
