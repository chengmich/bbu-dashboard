import api from '../api/axios'

const authService = {
  async login(email, password) {
    const { data } = await api.post('/auth/login', {
      email,
      password,
      device_name: 'bbu-dashboard',
    })
    return data
  },

  async getUser() {
    const { data } = await api.get('/auth/me')
    return data.user
  },

  async logout() {
    try {
      await api.post('/auth/logout')
    } finally {
      sessionStorage.removeItem('access_token')
    }
  },
}

export default authService
