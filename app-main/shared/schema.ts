import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const accounts = pgTable("accounts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(), // 'Futuros', 'Forex', 'Pessoal', 'Cripto'
  type: text("type").notNull(), // 'Funded', 'Challenge', 'Pessoal'
  status: text("status").notNull(), // 'Ativa', 'Pausada'
  currency: text("currency").notNull(), // 'USD', 'BRL'
  fundingInitial: decimal("funding_initial").notNull(),
  fundingCurrent: decimal("funding_current").notNull(),
  profitSplit: integer("profit_split").notNull(), // percentage
  payoutFrequency: text("payout_frequency").notNull(),
  nextPayout: text("next_payout"),
  logo: text("logo").notNull(),
});

export const payouts = pgTable("payouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").notNull(),
  date: text("date").notNull(),
  requestedAmount: decimal("requested_amount").notNull(),
  receivedAmount: decimal("received_amount").notNull(),
  currency: text("currency").notNull(),
  method: text("method").notNull(),
  approvalDate: text("approval_date"),
  status: text("status").notNull(), // 'Completed', 'Pending'
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertAccountSchema = createInsertSchema(accounts).omit({
  id: true,
});

export const insertPayoutSchema = createInsertSchema(payouts).omit({
  id: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertAccount = z.infer<typeof insertAccountSchema>;
export type Account = typeof accounts.$inferSelect;
export type InsertPayout = z.infer<typeof insertPayoutSchema>;
export type Payout = typeof payouts.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
