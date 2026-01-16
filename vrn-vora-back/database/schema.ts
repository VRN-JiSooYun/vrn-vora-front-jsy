import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  timestamp,
  uuid,
  index,
  jsonb,
} from "drizzle-orm/pg-core";

export const fmoJobsTable = pgTable(
  "fmo_jobs",
  {
    id: uuid()
      .primaryKey()
      .default(sql`uuidv7()`),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    creator: text().notNull(),
    title: text().notNull(),
    status: text().notNull(),
    request: jsonb().notNull(),
    result: jsonb(),
    runningAt: timestamp("running_at", { withTimezone: true }),
    resultAt: timestamp("result_at", { withTimezone: true }),
  },
  (table) => [
    index("created_at_idx").on(table.createdAt),
    index("creator_idx").on(table.creator),
    index("status_idx").on(table.status),
  ],
);
