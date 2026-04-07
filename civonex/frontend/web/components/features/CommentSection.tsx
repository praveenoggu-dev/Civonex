'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { apiClient } from '@/lib/api'
import { Send } from 'lucide-react'

interface Comment {
  id: string
  content: string
  author_name: string
  created_at: string
}

interface CommentSectionProps {
  complaintId: string
}

export const CommentSection: React.FC<CommentSectionProps> = ({ complaintId }) => {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchComments()
  }, [complaintId])

  const fetchComments = async () => {
    setLoading(true)
    try {
      const response = await apiClient.getComments(complaintId)
      setComments(response.data.comments || [])
    } catch (error) {
      console.error('Failed to fetch comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setSubmitting(true)
    try {
      await apiClient.addComment(complaintId, newComment)
      setNewComment('')
      await fetchComments()
    } catch (error) {
      console.error('Failed to post comment:', error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Comments</h3>

      {/* Comment Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts or additional information..."
            className="input h-24 resize-none"
            disabled={submitting}
          />
          <div className="flex justify-end">
            <Button
              variant="primary"
              type="submit"
              loading={submitting}
              className="flex items-center gap-2"
            >
              <Send size={18} />
              Post Comment
            </Button>
          </div>
        </form>
      </Card>

      {/* Comments List */}
      <div className="space-y-4">
        {loading ? (
          <p className="text-center text-gray-500">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-center text-gray-500">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id}>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <p className="font-medium text-gray-900">{comment.author_name}</p>
                  <span className="text-xs text-gray-500">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700">{comment.content}</p>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
