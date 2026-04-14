import { NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq, like } from "drizzle-orm"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const role = searchParams.get("role")
    const profession = searchParams.get("profession")

    let query = db.select().from(users)

    if (role === "worker") {
      query = query.where(eq(users.role, "worker")) as typeof query
    } else if (role === "hirer") {
      query = query.where(eq(users.role, "hirer")) as typeof query
    }

    let allUsers = await query

    if (profession) {
      allUsers = allUsers.filter((user) => user.profession === profession)
    }

    const formattedUsers = allUsers.map((user) => ({
      id: user.id,
      name: user.name,
      phone: user.phone,
      profession: user.profession,
      city: user.city,
      state: user.state,
      hourlyRate: user.hourlyRate,
      experience: user.experience,
      bio: user.bio,
    }))

    return NextResponse.json(formattedUsers)
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    )
  }
}
