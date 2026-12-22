import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'

const UserProtectedWrapper = ({ children }) => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { setUser } = useContext(UserDataContext)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!token) {
            navigate('/login', { replace: true })
            return
        }

        let isActive = true

        const loadUser = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/users/profile`,
                    { headers: { Authorization: `Bearer ${token}` } }
                )

                if (isActive) {
                    setUser(response.data.user)
                    setIsLoading(false)
                }
            } catch (requestError) {
                if (!isActive) return

                if ([401, 403].includes(requestError.response?.status)) {
                    localStorage.removeItem('token')
                    setUser(null)
                    navigate('/login', { replace: true })
                    return
                }

                setError(requestError.response?.data?.message || requestError.message)
                setIsLoading(false)
            }
        }

        loadUser()

        return () => {
            isActive = false
        }
    }, [token, navigate, setUser])

    if (!token) {
        return null
    }

    if (isLoading) {
        return <div>Loading user profile...</div>
    }

    if (error) {
        return <div role="alert">Could not load user profile: {error}</div>
    }

    return <>{children}</>
}

export default UserProtectedWrapper
