// src/config/db.js
// Prisma Client singleton.
// Importing this file anywhere gives you the same client instance,
// so you never open more than one connection pool.

import { PrismaClient } from "@prisma/client";
import { env } from "./env.js";

const prisma = new PrismaClient({
  log:
    env.NODE_ENV === "development"
      ? ["query", "warn", "error"]
      : ["warn", "error"],
});

export default prisma;
