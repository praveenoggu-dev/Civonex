'use client'

import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { LikeButton } from '@/components/features/LikeButton'
import { CommentSection } from '@/components/features/CommentSection'
import { apiClient } from '@/lib/api'
import { Clock, MapPin, Tag } from 'lucide-react'

interface ComplaintDetail {
  id: string
  title: string
  description: string
  category: string
  location?: string
  status: 'open' | 'in_progress' | 'resolved'
  created_at: string
  updated_at: string
  author_name: string
  likes_count: number
  comments_count: number
  is_liked: boolean
  response?: string
}

const statusColors = {
  open: 'bg-blue-100 text-blue-800',
  in_progress: 'bg-yellow-100 text-yellow-800',
  resolved: 'bg-green-100 text-green-800',
}

export default function ComplaintDetailPage() {
  const params = useParams()
  const complaintId = params.id as string
  const [complaint, setComplaint] = useState<ComplaintDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchComplaint()
  }, [complaintId])

  const fetchComplaint = async () => {
    setLoading(true)
    try {
      const response = await apiClient.getComplaintById(complaintId)
      setComplaint(response.data)
    } catch (err) {
      setError('Failed to load complaint')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading complaint...</p>
      </div>
    )
  }

  if (error || !complaint) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error || 'Complaint not found'}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <a href="/complaints" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Complaints
        </a>
        <h1 className="text-4xl font-bold mb-4">{complaint.title}</h1>
        <div className="flex flex-wrap gap-4 items-center">
          <span
            className={`px-4 py-1 rounded-full text-sm font-medium ${
              statusColors[complaint.status]
            }`}
          >
            {complaint.status.replace('_', ' ')}
          </span>
          <span className="text-gray-600">by {complaint.author_name}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Complaint Details */}
          <Card>
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed">{complaint.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-t border-gray-200">
                <div className="flex items-start gap-3">
                  <Tag className="text-gray-400 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Category</p>
                    <p className="font-semibold">{complaint.category.replace('_', ' ')}</p>
                  </div>
                </div>

                {complaint.location && (
                  <div className="flex items-start gap-3">
                    <MapPin className="text-gray-400 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-semibold">{complaint.location}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Clock className="text-gray-400 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Submitted</p>
                    <p className="font-semibold">
                      {new Date(complaint.created_at).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-gray-400 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Last Updated</p>
                    <p className="font-semibold">
                      {new Date(complaint.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Official Response */}
          {complaint.response && (
            <Card>
              <h2 className="text-xl font-semibold mb-4">Official Response</h2>
              <div className="bg-green-50 border-l-4 border-green-600 p-4">
                <p className="text-green-900">{complaint.response}</p>
              </div>
            </Card>
          )}

          {/* Comments Section */}
          <CommentSection complaintId={complaintId} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Like Button */}
          <Card>
            <h3 className="text-lg font-semibold mb-4">Support This Complaint</h3>
            <p className="text-gray-600 text-sm mb-4">
              Click to show support and help bring attention to this issue.
            </p>
            <LikeButton
              complaintId={complaintId}
              initialLiked={complaint.is_liked}
              initialCount={complaint.likes_count}
            />
          </Card>

          {/* Stats */}
          <Card>
            <h3 className="text-lg font-semibold mb-4">Engagement</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Likes</span>
                <span className="font-semibold">{complaint.likes_count}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Comments</span>
                <span className="font-semibold">{complaint.comments_count}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
