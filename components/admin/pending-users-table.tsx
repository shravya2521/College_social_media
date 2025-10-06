"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Check, X, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface Profile {
  id: string
  email: string
  full_name: string
  student_id: string | null
  department: string | null
  year_of_study: number | null
  bio: string | null
  approval_status: string
  created_at: string
}

interface PendingUsersTableProps {
  users: Profile[]
}

export function PendingUsersTable({ users }: PendingUsersTableProps) {
  const [loading, setLoading] = useState<string | null>(null)
  const router = useRouter()

  const handleApproval = async (userId: string, status: "approved" | "rejected") => {
    setLoading(userId)
    try {
      const response = await fetch("/api/admin/approve-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId, status }),
      })

      if (!response.ok) {
        throw new Error("Failed to update user status")
      }

      router.refresh()
    } catch (error) {
      console.error("Error updating user:", error)
      alert("Failed to update user status")
    } finally {
      setLoading(null)
    }
  }

  if (users.length === 0) {
    return <div className="py-8 text-center text-muted-foreground">No pending approvals</div>
  }

  return (
    <div className="rounded-md border border-red-100">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Student ID</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Year</TableHead>
            <TableHead>Registered</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.full_name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.student_id || <Badge variant="secondary">Not provided</Badge>}</TableCell>
              <TableCell>{user.department || <Badge variant="secondary">Not provided</Badge>}</TableCell>
              <TableCell>
                {user.year_of_study ? `Year ${user.year_of_study}` : <Badge variant="secondary">Not provided</Badge>}
              </TableCell>
              <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => handleApproval(user.id, "approved")}
                    disabled={loading === user.id}
                  >
                    {loading === user.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Check className="mr-1 h-4 w-4" />
                        Approve
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleApproval(user.id, "rejected")}
                    disabled={loading === user.id}
                  >
                    {loading === user.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <X className="mr-1 h-4 w-4" />
                        Reject
                      </>
                    )}
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
