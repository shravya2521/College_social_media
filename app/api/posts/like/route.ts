import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { postId, action } = await request.json()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (action === "like") {
      const { error } = await supabase.from("likes").insert({
        post_id: postId,
        user_id: user.id,
      })

      if (error) {
        throw error
      }
    } else {
      const { error } = await supabase.from("likes").delete().eq("post_id", postId).eq("user_id", user.id)

      if (error) {
        throw error
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating like:", error)
    return NextResponse.json({ error: "Failed to update like" }, { status: 500 })
  }
}
