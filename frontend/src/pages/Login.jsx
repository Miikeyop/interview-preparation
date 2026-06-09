import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/auth.api'

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const goToRegister = () => {
    navigate("/register")
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // await the async login function
      const data = await login({ email, password })
      console.log("Successfully logged in:", data)

      // redirect after success
      navigate('/home')
    } catch (err) {
      // show proper backend error if available
      setError( err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='bg-[#1D1D1D] text-white h-screen flex flex-col items-center justify-center'>
      <h1 className='text-3xl font-bold mb-6'>Login</h1>

      <form 
        onSubmit={submitHandler}
        className='bg-[#2A2A2A] p-8 rounded-xl shadow-lg w-80 flex flex-col gap-6'
      >
        <div className='flex flex-col gap-4'>
          <input 
            type="email"
            placeholder='Enter email'
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className='p-3 rounded bg-[#3A3A3A] outline-none'
          />

          <input 
            type="password"
            placeholder='Password'
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            className='p-3 rounded bg-[#3A3A3A] outline-none'
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className='bg-blue-600 hover:bg-blue-700 p-3 rounded font-semibold transition disabled:opacity-50'
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        <div className='flex justify-between items-center text-sm'>
          <h1 className='text-gray-400'>If not registered?</h1>
          <button 
            type="button"
            onClick={goToRegister}
            className='text-blue-500 hover:underline'
          >
            Register
          </button>
        </div>
      </form>
    </div>
  )
}

export default Login