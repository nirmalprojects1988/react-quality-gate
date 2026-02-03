import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { RegistrationForm } from '../../components/RegistrationForm'

describe('RegistrationForm', () => {
  it('disables register button initially', () => {
    render(<RegistrationForm />)

    const button = screen.getByRole('button', { name: /register/i })
    expect(button).toBeDisabled()
  })

  it('enables register button when all required fields are valid', async () => {
    const user = userEvent.setup()
    render(<RegistrationForm />)

    await user.type(
      screen.getByLabelText(/email/i),
      'test@test.com'
    )

    await user.type(
      screen.getByLabelText(/password/i),
      '123456'
    )

    await user.click(
      screen.getByRole('radio', { name: /^male$/i })
    )

    await user.click(
      screen.getByLabelText(/i accept the terms and conditions/i)
    )

    const button = screen.getByRole('button', { name: /register/i })
    expect(button).toBeEnabled()
  })
})
