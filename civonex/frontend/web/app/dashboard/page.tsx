'use client'

import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { apiClient } from '@/lib/api'
import { PieChart, BarChart3, TrendingUp } from 'lucide-react'

interface DashboardStats {
  total_complaints: number
  open_complaints: number
  in_progress_complaints: number
  resolved_complaints: number
  average_resolution_time_days: number
  most_common_category: string
  total_citizens: number
  satisfaction_rate: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await apiClient.getDashboardStats()
      setStats(response.data)
    } catch (err) {
      setError('Failed to load dashboard statistics')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No data available</p>
      </div>
    )
  }

  const resolutionRate = Math.round((stats.resolved_complaints / stats.total_complaints) * 100)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Governance Dashboard</h1>
        <p className="text-gray-600">System-wide transparency and performance metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">Total Complaints</p>
              <BarChart3 className="text-blue-600" size={24} />
            </div>
            <p className="text-3xl font-bold">{stats.total_complaints}</p>
            <p className="text-sm text-gray-500">All time</p>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">Open</p>
              <PieChart className="text-blue-500" size={24} />
            </div>
            <p className="text-3xl font-bold">{stats.open_complaints}</p>
            <p className="text-sm text-gray-500">Awaiting review</p>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">In Progress</p>
              <TrendingUp className="text-yellow-600" size={24} />
            </div>
            <p className="text-3xl font-bold">{stats.in_progress_complaints}</p>
            <p className="text-sm text-gray-500">Being worked on</p>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">Resolved</p>
              <PieChart className="text-green-600" size={24} />
            </div>
            <p className="text-3xl font-bold">{stats.resolved_complaints}</p>
            <p className="text-sm text-gray-500">{resolutionRate}% success rate</p>
          </div>
        </Card>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 text-sm">Average Resolution Time</p>
              <p className="text-2xl font-bold">{stats.average_resolution_time_days} days</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Citizen Satisfaction Rate</p>
              <div className="mt-2 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: `${stats.satisfaction_rate}%` }}
                ></div>
              </div>
              <p className="text-right text-sm font-semibold">{stats.satisfaction_rate}%</p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-4">System Info</h3>
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 text-sm">Total Citizens</p>
              <p className="text-2xl font-bold">{stats.total_citizens}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Most Common Category</p>
              <p className="text-lg font-semibold">
                {stats.most_common_category.replace('_', ' ')}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Status Breakdown */}
      <Card>
        <h3 className="text-xl font-semibold mb-6">Complaint Status Overview</h3>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Open</span>
              <span className="text-blue-600 font-semibold">{stats.open_complaints}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{
                  width: `${(stats.open_complaints / stats.total_complaints) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">In Progress</span>
              <span className="text-yellow-600 font-semibold">
                {stats.in_progress_complaints}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-yellow-600 h-3 rounded-full"
                style={{
                  width: `${(stats.in_progress_complaints / stats.total_complaints) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Resolved</span>
              <span className="text-green-600 font-semibold">
                {stats.resolved_complaints}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-600 h-3 rounded-full"
                style={{
                  width: `${(stats.resolved_complaints / stats.total_complaints) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
