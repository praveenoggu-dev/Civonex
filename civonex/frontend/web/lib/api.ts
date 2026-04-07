import axios, { AxiosInstance, AxiosError } from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

class ApiClient {
  private client: AxiosInstance

  constructor(baseURL: string = API_BASE_URL) {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Add token to requests if available
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    })

    // Handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token')
          window.location.href = '/sign-in'
        }
        return Promise.reject(error)
      }
    )
  }

  // Auth endpoints
  async signUp(email: string, password: string, fullName: string) {
    return this.client.post('/api/v1/auth/sign-up', {
      email,
      password,
      full_name: fullName,
    })
  }

  async signIn(email: string, password: string) {
    return this.client.post('/api/v1/auth/sign-in', { email, password })
  }

  // Complaint endpoints
  async getComplaints(page: number = 1, limit: number = 10) {
    return this.client.get('/api/v1/complaints', { params: { page, limit } })
  }

  async getComplaintById(id: string) {
    return this.client.get(`/api/v1/complaints/${id}`)
  }

  async createComplaint(data: any) {
    return this.client.post('/api/v1/complaints', data)
  }

  async updateComplaint(id: string, data: any) {
    return this.client.put(`/api/v1/complaints/${id}`, data)
  }

  async likeComplaint(id: string) {
    return this.client.post(`/api/v1/complaints/${id}/like`)
  }

  async unlikeComplaint(id: string) {
    return this.client.delete(`/api/v1/complaints/${id}/like`)
  }

  // Comment endpoints
  async addComment(complaintId: string, content: string) {
    return this.client.post(`/api/v1/complaints/${complaintId}/comments`, {
      content,
    })
  }

  async getComments(complaintId: string) {
    return this.client.get(`/api/v1/complaints/${complaintId}/comments`)
  }

  // Dashboard endpoints
  async getDashboardStats() {
    return this.client.get('/api/v1/dashboard/stats')
  }

  // Profile endpoints
  async getProfile() {
    return this.client.get('/api/v1/profile')
  }

  async updateProfile(data: any) {
    return this.client.put('/api/v1/profile', data)
  }
}

export const apiClient = new ApiClient()
