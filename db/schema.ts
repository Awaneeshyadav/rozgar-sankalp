import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
  decimal,
  integer,
} from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkUserId: text("clerk_user_id").notNull().unique(),
  email: text("email").notNull(),
  name: text("name"),
  phone: text("phone"),
  role: text("role").notNull().default("worker"),

  latitude: decimal("latitude", { precision: 10, scale: 7 }),
  longitude: decimal("longitude", { precision: 10, scale: 7 }),
  locationEnabled: boolean("location_enabled").default(false),
  city: text("city"),
  state: text("state"),
  address: text("address"),

  profession: text("profession"),
  skills: text("skills").array(),
  experience: integer("experience"),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }),
  bio: text("bio"),

  companyName: text("company_name"),

  avatar: text("avatar"),
  isOnboarded: boolean("is_onboarded").default(false),
  language: text("language").default("hi"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
})

export const jobs = pgTable("jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  hirerId: uuid("hirer_id")
    .references(() => users.id)
    .notNull(),

  title: text("title").notNull(),
  description: text("description").notNull(),
  profession: text("profession").notNull(),

  latitude: decimal("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 7 }).notNull(),
  city: text("city").notNull(),
  state: text("state"),
  address: text("address"),

  budget: decimal("budget", { precision: 10, scale: 2 }),
  budgetType: text("budget_type"),
  duration: text("duration"),
  workersNeeded: integer("workers_needed").default(1),

  status: text("status").default("open"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
})

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  jobId: uuid("job_id")
    .references(() => jobs.id)
    .notNull(),
  workerId: uuid("worker_id")
    .references(() => users.id)
    .notNull(),

  status: text("status").default("pending"),
  proposedRate: decimal("proposed_rate", { precision: 10, scale: 2 }),
  message: text("message"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
})

export const userRelations = relations(users, ({ many }) => ({
  jobs: many(jobs),
  applications: many(applications),
}))

export const jobRelations = relations(jobs, ({ one, many }) => ({
  hirer: one(users, {
    fields: [jobs.hirerId],
    references: [users.id],
  }),
  applications: many(applications),
}))

export const applicationRelations = relations(applications, ({ one }) => ({
  job: one(jobs, {
    fields: [applications.jobId],
    references: [jobs.id],
  }),
  worker: one(users, {
    fields: [applications.workerId],
    references: [users.id],
  }),
}))
