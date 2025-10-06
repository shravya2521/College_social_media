import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"
import Link from "next/link"

export default function PendingApprovalPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-red-50 to-white p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-red-600">Malnad College of Engineering</h1>
          <p className="mt-2 text-muted-foreground">Social Dashboard</p>
        </div>
        <Card className="border-red-100">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <Clock className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl text-red-600">Pending Approval</CardTitle>
            <CardDescription>Your account is waiting for admin approval</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              Thank you for signing up! Your account has been created successfully. An administrator will review your
              profile and approve it shortly.
            </p>
            <p className="text-center text-sm text-muted-foreground">
              You will be able to access the dashboard once your account is approved. Please check back later.
            </p>
            <div className="pt-4">
              <Link href="/auth/login">
                <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50 bg-transparent">
                  Back to Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
