import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

interface AccessTokenPayload {
  phone: string;
  accessToken: string;
  iat?: number;
  exp?: number;
}

// Extend the Request type definition to include the 'user' property
declare global {
  namespace Express {
    interface Request {
      user?: AccessTokenPayload;
    }
  }
}

const extractToken = (authHeader: string | undefined): string | null => {
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
};

export const verifyAccessToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const token = extractToken(req.headers["authorization"]);

  if (!token) {
    res.status(401).json({ message: "Invalid token format or missing token" });
    return;
  }

  try {
    const decoded = (await jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET as string
    )) as AccessTokenPayload;

    if (!decoded.phone || decoded.accessToken !== "accessToken") {
      res.status(403).json({ message: "Invalid token payload" });
      return;
    }

    req.user = decoded;
    next(); // Proceed to the next middleware or route handler
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      res.status(403).json({ message: "Token has expired" });
    } else if (err instanceof jwt.JsonWebTokenError) {
      res.status(403).json({ message: "Failed to authenticate token" });
    } else {
      res.status(500).json({ message: "Internal server error" });
    }
  }
};
