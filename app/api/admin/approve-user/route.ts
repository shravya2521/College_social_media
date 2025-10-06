import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { userId, status } = await request.json()

    // Verify the current user is an admin
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user is admin (first user)
    const { data: profiles } = await supabase
      .from("profiles")
      .select("created_at")
      .order("created_at", { ascending: true })
      .limit(1)

    const { data: currentProfile } = await supabase.from("profiles").select("created_at").eq("id", user.id).single()

    const isAdmin = profiles && currentProfile && profiles[0].created_at === currentProfile.created_at

    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Update the user's approval status
    const { error } = await supabase.from("profiles").update({ approval_status: status }).eq("id", userId)

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error approving user:", error)
    return NextResponse.json({ error: "Failed to update user status" }, { status: 500 })
  }
}
