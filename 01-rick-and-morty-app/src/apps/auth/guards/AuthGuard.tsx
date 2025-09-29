import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router';
import { lastPageViewedCacheKey } from '../../shared/middlewares/cacheLastPageViewedMiddleware';
import { getStringDataTemporalCached } from '../../shared/services/cache.service';

import authContext from '../providers/authProvider/auth.context';

const AuthGuard = (): React.ReactElement => {
  const { isAuthenticated } = useContext(authContext);

  if (!isAuthenticated.state) return <Navigate to="/sign-in" replace />;

  const getPathname = getStringDataTemporalCached(lastPageViewedCacheKey);

  if (!getPathname) return <Outlet />;

  return (
    <>
      <Outlet />
      <Navigate to={getPathname} replace />;
    </>
  );
};

export default AuthGuard;
