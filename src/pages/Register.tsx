import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Button } from '@/shadcn/button'
import { AuthCard } from '@/components/auth/AuthCard'
import {
    AuthInputField,
    type AuthInputFieldProps,
} from '@/components/auth/AuthInputField'
import { AuthFooterLink } from '@/components/auth/AuthFooterLink'
import { AuthMessage } from '@/components/auth/AuthMessage'

import {
    registerUser,
    resendSignupConfirmation,
} from '@/services/auth'

const resendCooldownSeconds = 60

export function Register() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    const [registering, setRegistering] = useState(false)
    const [resendingConfirmation, setResendingConfirmation] = useState(false)
    const [resendCooldown, setResendCooldown] = useState(0)

    const requestInProgress = registering || resendingConfirmation
    const canResendConfirmation =
        email.trim().length > 0 && resendCooldown === 0 && !requestInProgress

    const fields: AuthInputFieldProps[] = [
        {
            id: 'email',
            label: 'Email',
            type: 'email',
            placeholder: 'you@example.com',
            value: email,
            disabled: requestInProgress,
            onChange: setEmail,
        },
        {
            id: 'password',
            label: 'Password',
            type: 'password',
            placeholder: 'Minimum 6 characters',
            value: password,
            disabled: requestInProgress,
            onChange: setPassword,
        },
        {
            id: 'confirm-password',
            label: 'Confirm password',
            type: 'password',
            placeholder: 'Repeat password',
            value: confirmPassword,
            disabled: requestInProgress,
            onChange: setConfirmPassword,
        },
    ]

    useEffect(() => {
        if (resendCooldown === 0) {
            return
        }

        const timeoutId = window.setTimeout(() => {
            setResendCooldown((currentCooldown) => currentCooldown - 1)
        }, 1000)

        return () => {
            window.clearTimeout(timeoutId)
        }
    }, [resendCooldown])

    function validateForm() {
        if (password !== confirmPassword) {
            return 'Passwords do not match'
        }

        if (password.length < 6) {
            return 'Password must be at least 6 characters'
        }

        return ''
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setErrorMessage('')
        setSuccessMessage('')

        const validationError = validateForm()

        if (validationError) {
            setErrorMessage(validationError)
            return
        }

        setRegistering(true)

        try {
            const data = await registerUser({ email, password })

            if (!data.session) {
                setSuccessMessage('Account created. Check your email to confirm it.')
                setResendCooldown(resendCooldownSeconds)
                return
            }

            navigate('/')
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setRegistering(false)
        }
    }

    async function handleResendConfirmation() {
        setErrorMessage('')
        setSuccessMessage('')

        if (!email.trim()) {
            setErrorMessage('Enter your email before resending confirmation.')
            return
        }

        setResendingConfirmation(true)

        try {
            await resendSignupConfirmation(email)
            setSuccessMessage('Confirmation email sent again. Check your inbox.')
            setResendCooldown(resendCooldownSeconds)
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setResendingConfirmation(false)
        }
    }

    return (
        <AuthCard
            title="Create account"
            description="Create your AppCheck account."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map((field) => (
                    <AuthInputField key={field.id} {...field} />
                ))}

                <AuthMessage message={errorMessage} type="error" />
                <AuthMessage message={successMessage} type="success" />

                <Button
                    type="submit"
                    className="w-full rounded-md!"
                    disabled={requestInProgress}
                >
                    {registering ? 'Creating account...' : 'Create account'}
                </Button>

                <Button
                    type="button"
                    variant="secondary"
                    className="w-full rounded-md!"
                    disabled={!canResendConfirmation}
                    onClick={handleResendConfirmation}
                >
                    {resendingConfirmation
                        ? 'Sending confirmation...'
                        : resendCooldown > 0
                          ? `Resend confirmation in ${resendCooldown}s`
                          : 'Resend confirmation email'}
                </Button>

                <AuthFooterLink
                    text="Already have an account?"
                    linkText="Login"
                    to="/login"
                />
            </form>
        </AuthCard>
    )
}