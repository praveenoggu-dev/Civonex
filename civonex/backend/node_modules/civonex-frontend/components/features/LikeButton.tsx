'use client'

import React, { useState } from 'react'
import { ThumbsUp } from 'lucide-react'
import { apiClient } from '@/lib/api'

interface LikeButtonProps {
  complaintId: string
  initialLiked?: boolean
  initialCount?: number
  onLikeChange?: (liked: boolean, count: number) => void
}

export const LikeButton: React.FC<LikeButtonProps> = ({
  complaintId,
  initialLiked = false,
  initialCount = 0,
  onLikeChange,
}) => {
  const [liked, setLiked] = useState(initialLiked)
  const [count, setCount] = useState(initialCount)
  const [loading, setLoading] = useState(false)

  const handleLike = async () => {
    setLoading(true)
    try {
      if (liked) {
        await apiClient.unlikeComplaint(complaintId)
        setLiked(false)
        setCount(count - 1)
        onLikeChange?.(false, count - 1)
      } else {
        await apiClient.likeComplaint(complaintId)
        setLiked(true)
        setCount(count + 1)
        onLikeChange?.(true, count + 1)
      }
    } catch (error) {
      console.error('Failed to update like:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleLike}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
        liked
          ? 'bg-blue-100 text-blue-600'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      } disabled:opacity-50`}
    >
      <ThumbsUp size={18} />
      <span>{count}</span>
    </button>
  )
}
