import type { RouteObject } from 'react-router';

import Register from './register/Register';
import SignIn from './signIn/SignIn';

export const registerPath: RouteObject = {
  Component: Register,
  path: '/register',
};

export const signInPath: RouteObject = {
  Component: SignIn,
  path: '/sign-in',
};

const authRoutes: RouteObject[] = [registerPath, signInPath];

export default authRoutes;
