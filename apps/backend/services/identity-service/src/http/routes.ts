import type { Express } from 'express';
import { changePasswordInput, loginInput, logoutInput, refreshInput, registerInput } from '@saudaro/api-contracts';
import type { TokenService } from '@saudaro/authentication';
import { AuthenticationError, asyncHandler } from '@saudaro/error-handling';
import { requireCaller, requireServiceAuth } from '@saudaro/service-kit';
import { parseInput } from '@saudaro/validation';
import { HEADERS } from '@saudaro/api-contracts';
import type { AuthService } from '../application/auth-service.ts';

const GATEWAY = 'api-gateway';

/** `/v1/auth/*` is internal (called by the gateway with a service token); only the gateway may call it. Only the JWKS is public. */
export function mountRoutes(app: Express, deps: { auth: AuthService; tokens: TokenService; serviceName: string }): void {
  const { auth, tokens } = deps;
  const internal = [requireServiceAuth(tokens, deps.serviceName), requireCaller(GATEWAY)];

  app.get('/.well-known/jwks.json', (_req, res) => {
    res.json(tokens.jwks());
  });
  app.post(
    '/v1/auth/register',
    internal,
    asyncHandler(async (req, res) => {
      await auth.register(parseInput(registerInput, req.body));
      res.status(202).json({});
    }),
  );
  app.post(
    '/v1/auth/login',
    internal,
    asyncHandler(async (req, res) => {
      res.json(await auth.login(parseInput(loginInput, req.body)));
    }),
  );
  app.post(
    '/v1/auth/refresh',
    internal,
    asyncHandler(async (req, res) => {
      res.json(
        await auth.refresh(parseInput(refreshInput, req.body), {
          [HEADERS.requestId]: req.id,
          [HEADERS.correlationId]: req.correlationId,
        }),
      );
    }),
  );
  app.post(
    '/v1/auth/logout',
    internal,
    asyncHandler(async (req, res) => {
      await auth.logout(parseInput(logoutInput, req.body));
      res.status(204).end();
    }),
  );
  /** Signed-in password change; the gateway forwards the user's access token next to its own service token. */
  app.post(
    '/v1/auth/change-password',
    internal,
    asyncHandler(async (req, res) => {
      const token = req.header(HEADERS.userToken);
      if (!token) throw new AuthenticationError('User authentication is required.', { code: 'USER_AUTH_REQUIRED' });
      const claims = await tokens.verifyAccess(token);
      await auth.changePassword(claims.sub, parseInput(changePasswordInput, req.body));
      res.setHeader('Cache-Control', 'private, no-store');
      res.status(204).end();
    }),
  );
}
