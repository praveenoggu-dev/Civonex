'use client'

import React from 'react'
import Link from 'next/link'
import { Card } from './Card'
import { MessageCircle, ThumbsUp } from 'lucide-react'

export interface Complaint {
  id: string
  title: string
  description: string
  category: string
  status: 'open' | 'in_progress' | 'resolved'
  created_at: string
  likes_count: number
  comments_count: number
  author_name: string
  is_liked?: boolean
}

interface ComplaintCardProps {
  complaint: Complaint
  onLike?: (id: string) => void
  loading?: boolean
}

const statusColors = {
  open: 'bg-blue-100 text-blue-800',
  in_progress: 'bg-yellow-100 text-yellow-800',
  resolved: 'bg-green-100 text-green-800',
}

const categoryColors = {
  infrastructure: 'bg-purple-100 text-purple-800',
  utilities: 'bg-pink-100 text-pink-800',
  environment: 'bg-green-100 text-green-800',
  public_safety: 'bg-red-100 text-red-800',
  other: 'bg-gray-100 text-gray-800',
}

export const ComplaintCard: React.FC<ComplaintCardProps> = ({
  complaint,
  onLike,
  loading = false,
}) => {
  return (
    <Link href={`/complaint/${complaint.id}`}>
      <Card hoverable>
        <div className="space-y-3">
          {/* Header */}
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                {complaint.title}
              </h3>
              <p className="text-sm text-gray-600">by {complaint.author_name}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                statusColors[complaint.status]
              }`}
            >
              {complaint.status.replace('_', ' ')}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 line-clamp-3">{complaint.description}</p>

          {/* Tags and Metadata */}
          <div className="flex flex-wrap gap-2">
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                categoryColors[complaint.category] || categoryColors.other
              }`}
            >
              {complaint.category.replace('_', ' ')}
            </span>
            <span className="text-xs text-gray-500">
              {new Date(complaint.created_at).toLocaleDateString()}
            </span>
          </div>

          {/* Footer - Actions */}
          <div className="flex gap-4 items-center text-gray-600 text-sm pt-2 border-t border-gray-100">
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onLike?.(complaint.id)
              }}
              className={`flex items-center gap-2 hover:text-blue-600 transition-colors ${
                complaint.is_liked ? 'text-blue-600' : ''
              }`}
              disabled={loading}
            >
              <ThumbsUp size={16} />
              <span>{complaint.likes_count}</span>
            </button>
            <div className="flex items-center gap-2">
              <MessageCircle size={16} />
              <span>{complaint.comments_count}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
