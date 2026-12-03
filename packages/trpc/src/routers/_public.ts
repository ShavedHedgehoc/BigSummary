import { router } from '../trpc';
import { publicAuthRouter } from './auth/public';

// Import public sub-routers as you add them:
// import { publicApplicationRouter } from './application/public';

export const publicAppRouter = router({
  auth: publicAuthRouter,
  // application: publicApplicationRouter,
});

export type PublicAppRouter = typeof publicAppRouter;
