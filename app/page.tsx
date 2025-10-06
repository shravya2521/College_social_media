import { Button } from "@/components/ui/button"
import { GraduationCap, Users, MessageSquare, Heart } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-red-50 via-white to-red-50">
      {/* Header */}
      <header className="border-b border-red-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-red-600" />
            <span className="text-xl font-bold text-red-600">MCE Social</span>
          </div>
          <div className="flex gap-3">
            <Link href="/auth/login">
              <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent">
                Login
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-red-600 hover:bg-red-700">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight text-balance">
              Welcome to <span className="text-red-600">Malnad College of Engineering</span> Social Dashboard
            </h1>
            <p className="mb-8 text-xl text-muted-foreground text-pretty">
              Connect with your fellow students, share experiences, and build a vibrant college community. Join the
              conversation today!
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  Get Started
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                >
                  Login
                </Button>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="mx-auto mt-20 grid max-w-5xl gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center gap-4 rounded-lg border border-red-100 bg-white p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <Users className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold">Connect with Peers</h3>
              <p className="text-sm text-muted-foreground">
                Build meaningful connections with students across all departments and years
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-lg border border-red-100 bg-white p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <MessageSquare className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold">Share & Discuss</h3>
              <p className="text-sm text-muted-foreground">
                Post updates, share knowledge, and engage in meaningful discussions
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-lg border border-red-100 bg-white p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold">Build Community</h3>
              <p className="text-sm text-muted-foreground">
                Create a supportive environment where everyone can thrive together
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-red-100 bg-white py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Malnad College of Engineering. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
