import { NextResponse } from "next/server"
import { db } from "@/db"
import { jobs, users, applications } from "@/db/schema"
import { eq, desc, sql } from "drizzle-orm"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const hirerId = searchParams.get("hirerId")

    if (!hirerId) {
      return NextResponse.json({ error: "Hirer ID required" }, { status: 400 })
    }

    const hirerUser = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.clerkUserId, hirerId))
      .limit(1)

    if (!hirerUser.length) {
      return NextResponse.json([])
    }

    const hirerJobs = await db
      .select({
        id: jobs.id,
        title: jobs.title,
        description: jobs.description,
        profession: jobs.profession,
        city: jobs.city,
        state: jobs.state,
        address: jobs.address,
        budget: jobs.budget,
        budgetType: jobs.budgetType,
        duration: jobs.duration,
        workersNeeded: jobs.workersNeeded,
        status: jobs.status,
        createdAt: jobs.createdAt,
      })
      .from(jobs)
      .where(eq(jobs.hirerId, hirerUser[0].id))
      .orderBy(desc(jobs.createdAt))

    const jobsWithApplications = await Promise.all(
      hirerJobs.map(async (job) => {
        const [countResult] = await db
          .select({ count: sql<number>`count(*)` })
          .from(applications)
          .where(eq(applications.jobId, job.id))

        return {
          ...job,
          createdAt: job.createdAt?.toISOString(),
          applicationsCount: Number(countResult?.count) || 0,
        }
      })
    )

    return NextResponse.json(jobsWithApplications)
  } catch (error) {
    console.error("Error fetching hirer jobs:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}
