import { CognitoJwtVerifier } from "aws-jwt-verify";
import { createMiddleware } from "hono/factory";

const verifier = CognitoJwtVerifier.create({
  userPoolId: process.env.USER_POOL_ID!,
  clientId: process.env.CLIENT_ID!,
  tokenUse: "access",
});

export const requireAuth = createMiddleware(async (c, next) => {
  const token = c.req.header("Authorization")?.replace(/^Bearer /, "");
  if (!token)
    return c.json(
      { message: "認証されていません。再ログインしてください。" },
      401,
    );
  try {
    const payload = await verifier.verify(token);
    c.set("auth", {
      sub: payload.sub,
      permissions: payload["cognito:groups"] ?? [],
      token,
    });
  } catch {
    return c.json(
      { message: "認証されていません。再ログインしてください。" },
      401,
    );
  }
  await next();
});
