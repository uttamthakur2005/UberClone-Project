import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { CaptainDataContext } from '../context/CaptainContext'

const CaptainProtectedWrapper = ({ children }) => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { setCaptain } = useContext(CaptainDataContext)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!token) {
            navigate('/captain-login', { replace: true })
            return
        }

        let isActive = true

        const loadCaptain = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/captains/profile`,
                    { headers: { Authorization: `Bearer ${token}` } }
                )

                if (isActive) {
                    setCaptain(response.data.captain)
                    setIsLoading(false)
                }
            } catch (requestError) {
                if (!isActive) return

                if ([401, 403].includes(requestError.response?.status)) {
                    localStorage.removeItem('token')
                    setCaptain(null)
                    navigate('/captain-login', { replace: true })
                    return
                }

                setError(requestError.response?.data?.message || requestError.message)
                setIsLoading(false)
            }
        }

        loadCaptain()

        return () => {
            isActive = false
        }
    }, [token, navigate, setCaptain])

    if (!token) {
        return null
    }

    if (isLoading) {
        return <div>Loading captain profile...</div>
    }

    if (error) {
        return <div role="alert">Could not load captain profile: {error}</div>
    }

    return <>{children}</>
}

export default CaptainProtectedWrapper
