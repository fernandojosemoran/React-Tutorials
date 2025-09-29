import { Navigate, Outlet } from 'react-router';
import { useContext } from 'react';

import authContext from '../providers/authProvider/auth.context';

const HiddenAuthFormsGuard = (): React.ReactElement => {
  const { isAuthenticated } = useContext(authContext);

  if (isAuthenticated.state) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default HiddenAuthFormsGuard;
