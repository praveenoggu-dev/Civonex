'use client'

import React, { useState, useEffect } from 'react'
import { ComplaintCard, Complaint } from '@/components/ui/ComplaintCard'
import { apiClient } from '@/lib/api'

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchComplaints()
  }, [page, filter])

  const fetchComplaints = async () => {
    setLoading(true)
    try {
      const response = await apiClient.getComplaints(page, 12)
      setComplaints(response.data.complaints || [])
    } catch (error) {
      console.error('Failed to fetch complaints:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async (id: string) => {
    try {
      const complaint = complaints.find((c) => c.id === id)
      if (complaint?.is_liked) {
        await apiClient.unlikeComplaint(id)
      } else {
        await apiClient.likeComplaint(id)
      }
      fetchComplaints()
    } catch (error) {
      console.error('Failed to like complaint:', error)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Public Complaints</h1>
        <p className="text-gray-600">
          View and engage with complaints from the community
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Search
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search complaints..."
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Status
            </label>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value)
                setPage(1)
              }}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Complaints Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading complaints...</p>
        </div>
      ) : complaints.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-gray-500">No complaints found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onLike={handleLike}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {complaints.length > 0 && (
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">Page {page}</span>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
