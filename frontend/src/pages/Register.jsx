import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../services/auth.api' // your axios service

const Register = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const goToLogin = () => {
    navigate("/login")
  }

  const submithandler = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const data = await register({ username, email, password })
      console.log("User registered successfully:", data)
      navigate("/login") // redirect after success
    } catch (err) {
      console.log(err)
      setError(err.message || "Something went wrong") // show backend error
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='bg-[#1D1D1D] text-white h-screen flex flex-col items-center justify-center'>
      
      <h1 className='text-3xl font-bold mb-6'>
        Register
      </h1>

      <form 
        onSubmit={submithandler}
        className='bg-[#2A2A2A] p-8 rounded-xl shadow-lg w-80 flex flex-col gap-6'
      >
        <div className='flex flex-col gap-4'>
          <input 
            type="text"
            placeholder='Enter username'
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className='p-3 rounded bg-[#3A3A3A] outline-none'
            autoFocus
          />

          <input 
            type="email"
            placeholder='Enter email'
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='p-3 rounded bg-[#3A3A3A] outline-none'
          />

          <input 
            type="password"
            placeholder='Password'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='p-3 rounded bg-[#3A3A3A] outline-none'
          />

          {/* Show backend error */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className='bg-green-600 hover:bg-green-700 p-3 rounded font-semibold transition disabled:opacity-50'
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        <div className='flex justify-between items-center text-sm'>
          <h1 className='text-gray-400'>
            Already have an account?
          </h1>
          <button 
            type="button"
            onClick={goToLogin}
            className='text-green-500 hover:underline'
          >
            Login
          </button>
        </div>

      </form>
    </div>
  )
}

export default Register