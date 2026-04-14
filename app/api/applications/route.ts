import { NextResponse } from "next/server"
import { db } from "@/db"
import { applications, users, jobs } from "@/db/schema"
import { eq, desc } from "drizzle-orm"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const workerId = searchParams.get("workerId")
    const jobId = searchParams.get("jobId")

    if (jobId) {
      const jobApplications = await db
        .select({
          id: applications.id,
          status: applications.status,
          proposedRate: applications.proposedRate,
          message: applications.message,
          createdAt: applications.createdAt,
          workerName: users.name,
          workerPhone: users.phone,
          workerProfession: users.profession,
        })
        .from(applications)
        .leftJoin(users, eq(applications.workerId, users.id))
        .where(eq(applications.jobId, jobId))
        .orderBy(desc(applications.createdAt))

      return NextResponse.json(jobApplications)
    }

    if (workerId) {
      const workerApplications = await db
        .select({
          id: applications.id,
          jobId: applications.jobId,
          status: applications.status,
          proposedRate: applications.proposedRate,
          message: applications.message,
          createdAt: applications.createdAt,
        })
        .from(applications)
        .where(eq(applications.workerId, workerId))
        .orderBy(desc(applications.createdAt))

      const applicationsWithJobs = await Promise.all(
        workerApplications.map(async (app) => {
          const [job] = await db
            .select({
              id: jobs.id,
              title: jobs.title,
              description: jobs.description,
              profession: jobs.profession,
              city: jobs.city,
              state: jobs.state,
              budget: jobs.budget,
              budgetType: jobs.budgetType,
              duration: jobs.duration,
              hirerName: users.name,
            })
            .from(jobs)
            .leftJoin(users, eq(jobs.hirerId, users.id))
            .where(eq(jobs.id, app.jobId))
            .limit(1)

          return {
            ...app,
            createdAt: app.createdAt?.toISOString(),
            job: job || null,
          }
        })
      )

      return NextResponse.json(applicationsWithJobs)
    }

    return NextResponse.json([])
  } catch (error) {
    console.error("Error fetching applications:", error)
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { jobId, workerId, proposedRate, message } = body

    await db.insert(applications).values({
      jobId,
      workerId,
      proposedRate,
      message,
      status: "pending",
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error creating application:", error)
    return NextResponse.json(
      { error: "Failed to create application" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { applicationId, status } = body

    await db
      .update(applications)
      .set({
        status,
        updatedAt: new Date(),
      })
      .where(eq(applications.id, applicationId))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating application:", error)
    return NextResponse.json(
      { error: "Failed to update application" },
      { status: 500 }
    )
  }
}
