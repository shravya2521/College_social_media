"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Trash2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { formatDistanceToNow } from "date-fns"
import { CommentsSection } from "./comments-section"

interface Post {
  id: string
  content: string
  created_at: string
  user_id: string
  profiles: {
    id: string
    full_name: string
    avatar_url: string | null
    department: string | null
    year_of_study: number | null
  }
  likes: { count: number }[]
  comments: { count: number }[]
}

interface PostsFeedProps {
  posts: Post[]
  likedPostIds: Set<string>
  currentUserId: string
}

export function PostsFeed({ posts, likedPostIds, currentUserId }: PostsFeedProps) {
  const [localLikes, setLocalLikes] = useState<Set<string>>(likedPostIds)
  const [loadingLike, setLoadingLike] = useState<string | null>(null)
  const [loadingDelete, setLoadingDelete] = useState<string | null>(null)
  const [showComments, setShowComments] = useState<Set<string>>(new Set())
  const router = useRouter()

  const handleLike = async (postId: string) => {
    setLoadingLike(postId)
    const isLiked = localLikes.has(postId)

    try {
      const response = await fetch("/api/posts/like", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postId, action: isLiked ? "unlike" : "like" }),
      })

      if (!response.ok) {
        throw new Error("Failed to update like")
      }

      setLocalLikes((prev) => {
        const newSet = new Set(prev)
        if (isLiked) {
          newSet.delete(postId)
        } else {
          newSet.add(postId)
        }
        return newSet
      })

      router.refresh()
    } catch (error) {
      console.error("Error updating like:", error)
    } finally {
      setLoadingLike(null)
    }
  }

  const handleDelete = async (postId: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return

    setLoadingDelete(postId)
    try {
      const response = await fetch("/api/posts/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postId }),
      })

      if (!response.ok) {
        throw new Error("Failed to delete post")
      }

      router.refresh()
    } catch (error) {
      console.error("Error deleting post:", error)
      alert("Failed to delete post")
    } finally {
      setLoadingDelete(null)
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const toggleComments = (postId: string) => {
    setShowComments((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  if (posts.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">No posts yet. Be the first to share something!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => {
        const likesCount = post.likes[0]?.count || 0
        const commentsCount = post.comments[0]?.count || 0
        const isLiked = localLikes.has(post.id)
        const isOwnPost = post.user_id === currentUserId
        const areCommentsShown = showComments.has(post.id)

        return (
          <Card key={post.id} className="border-red-100">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={post.profiles.avatar_url || undefined} alt={post.profiles.full_name} />
                    <AvatarFallback className="bg-red-100 text-red-600">
                      {getInitials(post.profiles.full_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.profiles.full_name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {post.profiles.department && <span>{post.profiles.department}</span>}
                      {post.profiles.year_of_study && <span>• Year {post.profiles.year_of_study}</span>}
                      <span>• {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>
                {isOwnPost && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(post.id)}
                    disabled={loadingDelete === post.id}
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4 whitespace-pre-wrap text-pretty">{post.content}</p>
              <div className="flex items-center gap-4 border-t border-red-50 pt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLike(post.id)}
                  disabled={loadingLike === post.id}
                  className={isLiked ? "text-red-600 hover:text-red-700" : "text-muted-foreground"}
                >
                  <Heart className={`mr-2 h-4 w-4 ${isLiked ? "fill-red-600" : ""}`} />
                  {likesCount} {likesCount === 1 ? "Like" : "Likes"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleComments(post.id)}
                  className={areCommentsShown ? "text-red-600 hover:text-red-700" : "text-muted-foreground"}
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  {commentsCount} {commentsCount === 1 ? "Comment" : "Comments"}
                </Button>
              </div>
              {areCommentsShown && <CommentsSection postId={post.id} currentUserId={currentUserId} />}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
