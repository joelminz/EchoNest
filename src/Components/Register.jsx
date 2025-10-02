import React, { useState } from 'react'
import '../css/Login.css'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  registerStart,
  registerSuccess,
  registerFailure,
} from '../redux/slices/AuthSlice'

function Register() {
  const dispatch = useDispatch()
  const { loading, error, success } = useSelector((state) => state.auth)
  const dark = useSelector((state) => state.theme.darkMode) // correct capitalization

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(registerStart())

    setTimeout(() => {
      const { name, email, password } = form
      if (name && email && password) {
        dispatch(registerSuccess({ name, email }))
      } else {
        dispatch(registerFailure('Please fill all fields'))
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
          <h2 className='text-center'>Register</h2>

          <div className='mb-3'>
            <label className='form-label'>Name:</label>
            <input
              className='form-control'
              type='text'
              name='name'
              value={form.name}
              placeholder='Enter your Name'
              onChange={handleChange}
            />
          </div>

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
              Have an account?{' '}
              <Link
                to='/login'
                style={{ color: dark ? '#fff' : '#000', fontWeight: 'bold' }}
              >
                Login
              </Link>
            </p>
          </div>

          <button
            className='btn btn-outline-warning w-100'
            disabled={loading}
            type='submit'
          >
            {loading ? 'Registering...' : 'Register'}
          </button>

          {error && <p className='text-danger text-center mt-2'>{error}</p>}
          {success && (
            <p className='text-success text-center mt-2'>
              Registered successfully!
            </p>
          )}
        </form>
      </div>
    </>
  )
}

export default Register
