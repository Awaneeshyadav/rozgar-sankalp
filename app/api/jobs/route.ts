import { NextResponse } from "next/server"
import { db } from "@/db"
import { jobs, users } from "@/db/schema"
import { eq, desc } from "drizzle-orm"

export async function GET() {
  try {
    const allJobs = await db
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
        latitude: jobs.latitude,
        longitude: jobs.longitude,
        hirerName: users.name,
      })
      .from(jobs)
      .leftJoin(users, eq(jobs.hirerId, users.id))
      .where(eq(jobs.status, "open"))
      .orderBy(desc(jobs.createdAt))

    const formattedJobs = allJobs.map((job) => ({
      ...job,
      createdAt: job.createdAt?.toISOString(),
    }))

    return NextResponse.json(formattedJobs)
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      hirerId,
      title,
      description,
      profession,
      latitude,
      longitude,
      city,
      state,
      address,
      budget,
      budgetType,
      duration,
      workersNeeded,
    } = body

    await db.insert(jobs).values({
      hirerId,
      title,
      description,
      profession,
      latitude,
      longitude,
      city,
      state,
      address,
      budget,
      budgetType,
      duration,
      workersNeeded,
      status: "open",
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error creating job:", error)
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 })
  }
}
