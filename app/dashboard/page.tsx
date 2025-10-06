import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { CreatePostCard } from "@/components/dashboard/create-post-card"
import { PostsFeed } from "@/components/dashboard/posts-feed"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile) {
    redirect("/auth/login")
  }

  // Check approval status
  if (profile.approval_status === "pending") {
    redirect("/auth/pending-approval")
  }

  if (profile.approval_status === "rejected") {
    redirect("/auth/login")
  }

  // Get posts with user information, likes count, and comments count
  const { data: posts } = await supabase
    .from("posts")
    .select(
      `
      *,
      profiles:user_id (
        id,
        full_name,
        avatar_url,
        department,
        year_of_study
      ),
      likes (count),
      comments (count)
    `,
    )
    .order("created_at", { ascending: false })

  // Get user's likes
  const { data: userLikes } = await supabase.from("likes").select("post_id").eq("user_id", user.id)

  const likedPostIds = new Set(userLikes?.map((like) => like.post_id) || [])

  // Check if user is admin
  const { data: profiles } = await supabase
    .from("profiles")
    .select("created_at")
    .order("created_at", { ascending: true })
    .limit(1)

  const isAdmin = profiles && profiles[0].created_at === profile.created_at

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      <DashboardHeader profile={profile} isAdmin={isAdmin} />

      <main className="container mx-auto max-w-3xl px-4 py-8">
        <CreatePostCard userId={user.id} />
        <PostsFeed posts={posts || []} likedPostIds={likedPostIds} currentUserId={user.id} />
      </main>
    </div>
  )
}
