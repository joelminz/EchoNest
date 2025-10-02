import React, { useState } from 'react'
import '../css/Login.css'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginStart, loginSuccess, loginFailure } from '../redux/slices/AuthSlice'

function Login() {
  const dispatch = useDispatch()
  const { loading, error, success } = useSelector((state) => state.auth)
  const dark = useSelector((state) => state.theme.darkMode)

  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginStart())

    setTimeout(() => {
      const { email, password } = form
      if (email && password) {
        dispatch(loginSuccess({ email }))
      } else {
        dispatch(loginFailure('Please fill all fields'))
      }
    }, 1000)
  }

  return (
    <>
      <div
        id='card'
        style={{
          backgroundColor: dark ? '#222' : '#fff',
          color: dark ? '#fff' : '#000',
          boxShadow: dark
            ? '0 4px 12px rgba(255,255,255,0.2)'
            : '0 4px 12px rgba(0,0,0,0.3)',
          padding: '25px',
          borderRadius: '12px',
        }}
      >
        <form onSubmit={handleSubmit}>
          <h2 className='text-center'>Login</h2>

          <div className='mb-3'>
            <label className='form-label'>Email:</label>
            <input
              className='form-control'
              type='text'
              name='email'
              value={form.email}
              placeholder='Enter your Email'
              onChange={handleChange}
            />
          </div>

          <div className='mb-3'>
            <label className='form-label'>Password:</label>
            <input
              className='form-control'
              type='password'
              name='password'
              value={form.password}
              placeholder='Enter your Password'
              onChange={handleChange}
            />
          </div>

          <div className='text-center mb-3'>
            <p>
              Don't have an account?{' '}
              <Link
                to='/register'
                style={{ color: dark ? '#fff' : '#000', fontWeight: 'bold' }}
              >
                Register
              </Link>
            </p>
          </div>

          <button
            className='btn btn-outline-warning w-100'
            type='submit'
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Login'}
          </button>

          {error && <p className='text-danger text-center mt-2'>{error}</p>}
          {success && (
            <p className='text-success text-center mt-2'>Login successful!</p>
          )}
        </form>
      </div>
    </>
  )
}

export default Login
