import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { CaptainDataContext } from '../context/CaptainContext'

const CaptainLogout = () => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { setCaptain } = useContext(CaptainDataContext)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!token) {
            navigate('/captain-login', { replace: true })
            return
        }

        const logout = async () => {
            try {
                await axios.get(`${import.meta.env.VITE_BASE_URL}/captains/logout`, {
                    headers: { Authorization: `Bearer ${token}` }
                })

                localStorage.removeItem('token')
                setCaptain(null)
                navigate('/captain-login', { replace: true })
            } catch (requestError) {
                setError(requestError.response?.data?.message || requestError.message)
            }
        }

        logout()
    }, [navigate, setCaptain, token])

    return error
        ? <div role="alert">Could not log out: {error}</div>
        : <div>Logging out...</div>
}

export default CaptainLogout
