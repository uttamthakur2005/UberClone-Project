import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import axios from 'axios'

const UserLogin = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const { setUser } = useContext(UserDataContext)
    const navigate = useNavigate()

    const submitHandler = async (e)=> {
        e.preventDefault()
        setError('')

        const loginData = {
            email: email,
            password: password
        }

        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, loginData)
            const data = response.data
            setUser(data.user)
            localStorage.setItem('token', data.token)
            navigate('/home')

            setEmail('')
            setPassword('')
        } catch (requestError) {
            const responseError = requestError.response?.data
            const message = responseError?.message
                || responseError?.errors?.map((validationError) => validationError.msg).join(', ')
                || 'Unable to log in. Please try again.'
            setError(message)
        }

    }


    return (
        <div className='p-7 h-screen flex flex-col justify-between'>
            <div>
                <img className='w-16 mb-10' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="Uber" />

                <form onSubmit={submitHandler}>
                    <h3 className='text-lg font-medium mb-2'>What's your email</h3>
                    <input
                        required
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                        type="email" placeholder='email@example.com' />
                    <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
                    <input
                        required
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                        type="password" placeholder='password' />
                    {error && <p role="alert" className='text-red-600 mb-3'>{error}</p>}
                    <button
                        className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    >Login</button>
                </form>
                <p className='text-center '>New here? <Link to='/signup' className='text-blue-600' >Create New Account</Link></p>
            </div>
            <div>
                <Link to='/captain-login'
                        className='bg-[#10b461] text-white flex items-center justify-center font-semibold mb-5 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    >Sign in as Captain</Link>
            </div>
        </div>
    )
}

export default UserLogin
