import { useEffect, useReducer, useState } from 'react';

import {
  addStringDataToTemporalCache,
  getStringDataTemporalCached,
} from '../../../shared/services/cache.service';

import type React from 'react';
import authReducer, { userInitialState } from './auth.reducer';

import authContext from './auth.context';

type AuthProviderProps = {
  children: React.ReactNode;
};

const cacheKey: string = 'token';

const AuthProvider = ({ children }: AuthProviderProps): React.JSX.Element => {
  const [userState, userDispatch] = useReducer(authReducer, userInitialState);

  const [isAuthenticated, setIsAuthenticated] = useState<{
    state: boolean;
    error: string | undefined;
  }>({ error: undefined, state: false });

  useEffect(() => {
    const jwt = getStringDataTemporalCached(cacheKey);

    if (jwt) return setIsAuthenticated((prv) => ({ ...prv, state: true }));
  }, []);

  const validateIfUserIsValid = (
    username: string,
    email: string,
    password: string
  ): void => {
    if (!username) return;

    const getUser = userState.getAll.find((usr) => usr.email === email);

    if (!getUser)
      return setIsAuthenticated((prv) => ({ ...prv, error: 'Usuario no encontrado' }));

    if (!getUser.authorized)
      return setIsAuthenticated((prv) => ({
        ...prv,
        error:
          'Tu cuenta no esta autorizada, ve a tu servicio de correo electronico y autoriza tu cuenta.',
      }));

    if (getUser.password !== password || getUser.name !== username) {
      return setIsAuthenticated((prv) => ({
        ...prv,
        error: 'Nombre de usuario o contrasena incorrectos',
      }));
    }

    addStringDataToTemporalCache({ key: cacheKey, data: 'your-jwt' });
    setIsAuthenticated((prv) => ({ ...prv, state: true, error: undefined }));
  };

  return (
    <authContext.Provider
      value={{
        userDispatch,
        userState,
        isAuthenticated,
        validateIfUserIsValid,
      }}
    >
      {children}
    </authContext.Provider>
  );
};

export default AuthProvider;
