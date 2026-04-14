import { NextResponse } from "next/server"
import { db } from "@/db"
import { applications, users } from "@/db/schema"
import { eq } from "drizzle-orm"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params

    const jobApplicants = await db
      .select({
        id: applications.id,
        status: applications.status,
        proposedRate: applications.proposedRate,
        message: applications.message,
        createdAt: applications.createdAt,
        workerId: applications.workerId,
        workerName: users.name,
        workerPhone: users.phone,
        workerProfession: users.profession,
        workerExperience: users.experience,
        workerHourlyRate: users.hourlyRate,
        workerBio: users.bio,
        workerCity: users.city,
        workerState: users.state,
      })
      .from(applications)
      .leftJoin(users, eq(applications.workerId, users.id))
      .where(eq(applications.jobId, jobId))

    const formattedApplicants = jobApplicants.map((app) => ({
      ...app,
      createdAt: app.createdAt?.toISOString(),
    }))

    return NextResponse.json(formattedApplicants)
  } catch (error) {
    console.error("Error fetching applicants:", error)
    return NextResponse.json(
      { error: "Failed to fetch applicants" },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params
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
