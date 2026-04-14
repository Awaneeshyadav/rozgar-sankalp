import { NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      clerkUserId,
      email,
      name,
      phone,
      role,
      latitude,
      longitude,
      city,
      state,
      locationEnabled,
      profession,
      hourlyRate,
      experience,
      bio,
      companyName,
      address,
    } = body

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.clerkUserId, clerkUserId))
      .limit(1)

    if (existingUser.length > 0) {
      // Update existing user
      await db
        .update(users)
        .set({
          name,
          phone,
          role,
          latitude,
          longitude,
          city,
          state,
          locationEnabled,
          profession,
          hourlyRate,
          experience,
          bio,
          companyName,
          address,
          isOnboarded: true,
          updatedAt: new Date(),
        })
        .where(eq(users.clerkUserId, clerkUserId))

      return NextResponse.json({
        success: true,
        updated: true,
        userId: existingUser[0].id,
      })
    }

    // Create new user
    const [newUser] = await db
      .insert(users)
      .values({
        clerkUserId,
        email,
        name,
        phone,
        role,
        latitude,
        longitude,
        city,
        state,
        locationEnabled,
        profession,
        hourlyRate,
        experience,
        bio,
        companyName,
        address,
        isOnboarded: true,
      })
      .returning({ id: users.id })

    return NextResponse.json({
      success: true,
      created: true,
      userId: newUser.id,
    })
  } catch (error) {
    console.error("Onboarding error:", error)
    return NextResponse.json(
      { error: "Failed to save user data" },
      { status: 500 }
    )
  }
}
