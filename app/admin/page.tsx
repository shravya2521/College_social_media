import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, UserX, Clock } from "lucide-react"
import { PendingUsersTable } from "@/components/admin/pending-users-table"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if user is admin (first user)
  const { data: profiles } = await supabase
    .from("profiles")
    .select("created_at")
    .order("created_at", { ascending: true })
    .limit(1)

  const { data: currentProfile } = await supabase
    .from("profiles")
    .select("created_at, approval_status")
    .eq("id", user.id)
    .single()

  const isAdmin = profiles && currentProfile && profiles[0].created_at === currentProfile.created_at

  if (!isAdmin) {
    redirect("/dashboard")
  }

  // Get statistics
  const { count: pendingCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("approval_status", "pending")

  const { count: approvedCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("approval_status", "approved")

  const { count: rejectedCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("approval_status", "rejected")

  const { count: totalCount } = await supabase.from("profiles").select("*", { count: "exact", head: true })

  // Get pending users
  const { data: pendingUsers } = await supabase
    .from("profiles")
    .select("*")
    .eq("approval_status", "pending")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      <header className="border-b border-red-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-2xl font-bold text-red-600">Admin Dashboard</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card className="border-red-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
              <Users className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{totalCount || 0}</div>
            </CardContent>
          </Card>

          <Card className="border-red-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{pendingCount || 0}</div>
            </CardContent>
          </Card>

          <Card className="border-red-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
              <UserCheck className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{approvedCount || 0}</div>
            </CardContent>
          </Card>

          <Card className="border-red-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
              <UserX className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedCount || 0}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-red-100">
          <CardHeader>
            <CardTitle className="text-red-600">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <PendingUsersTable users={pendingUsers || []} />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
