import { useState } from 'react'
import './RegistrationForm.css'

export function RegistrationForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [gender, setGender] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const isEmailValid = email.includes('@')
  const isPasswordValid = password.length >= 6

  const isValid =
    isEmailValid &&
    isPasswordValid &&
    gender !== '' &&
    acceptedTerms

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    if (isValid) {
      setSubmitted(true)
    }
  }

  return (
    <div className="page">
      <form className="card" onSubmit={handleSubmit}>
        <h2>Create account</h2>

        {/* Email */}
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Minimum 6 characters"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        {/* Gender */}
        <div className="field">
          <label>Gender</label>
          <div className="inline">
            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === 'male'}
                onChange={e => setGender(e.target.value)}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === 'female'}
                onChange={e => setGender(e.target.value)}
              />
              Female
            </label>
          </div>
        </div>

        {/* Terms */}
        <div className="field checkbox">
          <label>
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={e => setAcceptedTerms(e.target.checked)}
            />
            I accept the terms and conditions
          </label>
        </div>

        <button type="submit" disabled={!isValid}>
          Register
        </button>

        {submitted && (
          <p className="success">Registration successful 🎉</p>
        )}
      </form>
    </div>
  )
}
