import { NextResponse } from "next/server"
import { db } from "@/db"
import { jobs, applications } from "@/db/schema"
import { eq } from "drizzle-orm"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params

    const [job] = await db
      .select()
      .from(jobs)
      .where(eq(jobs.id, jobId))
      .limit(1)

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 })
    }

    const jobApplications = await db
      .select({
        id: applications.id,
        status: applications.status,
        proposedRate: applications.proposedRate,
        message: applications.message,
        createdAt: applications.createdAt,
        workerName: applications.workerId,
      })
      .from(applications)
      .where(eq(applications.jobId, jobId))

    return NextResponse.json({
      ...job,
      createdAt: job.createdAt?.toISOString(),
      applications: jobApplications,
    })
  } catch (error) {
    console.error("Error fetching job:", error)
    return NextResponse.json({ error: "Failed to fetch job" }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params
    const body = await request.json()

    const { status, title, description, budget, budgetType, duration } = body

    await db
      .update(jobs)
      .set({
        ...(status && { status }),
        ...(title && { title }),
        ...(description && { description }),
        ...(budget && { budget }),
        ...(budgetType && { budgetType }),
        ...(duration && { duration }),
        updatedAt: new Date(),
      })
      .where(eq(jobs.id, jobId))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating job:", error)
    return NextResponse.json({ error: "Failed to update job" }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params

    await db.delete(jobs).where(eq(jobs.id, jobId))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting job:", error)
    return NextResponse.json({ error: "Failed to delete job" }, { status: 500 })
  }
}
