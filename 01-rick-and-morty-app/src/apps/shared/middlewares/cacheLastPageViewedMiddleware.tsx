import { type MiddlewareFunction } from 'react-router';

import { addStringDataToTemporalCache } from '../services/cache.service';

export const lastPageViewedCacheKey: string = 'lastPageViewed';

function cacheLastPageViewedMiddleware(): MiddlewareFunction {
  return ({ request }, next) => {
    const url = new URL(request.url);

    addStringDataToTemporalCache({ key: lastPageViewedCacheKey, data: url.pathname });

    // console.log({ url });
    // console.log({ request, params, context });

    // context.set({ defaultValue: 2025 }, 2000);
    return next();
  };
}

export default cacheLastPageViewedMiddleware;
