import { useEffect, useState, type FormEvent } from 'react'

import { Button } from '@/shadcn/button'
import { AuthCard } from '@/components/auth/AuthCard'
import {
    AuthInputField,
    type AuthInputFieldProps,
} from '@/components/auth/AuthInputField'
import { AuthFooterLink } from '@/components/auth/AuthFooterLink'
import { AuthMessage } from '@/components/auth/AuthMessage'

import { sendPasswordResetEmail } from '@/services/auth'

const resetCooldownSeconds = 60

export function ForgotPassword() {
    const [email, setEmail] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [cooldown, setCooldown] = useState(0)

    const requestDisabled = loading || cooldown > 0

    const fields: AuthInputFieldProps[] = [
        {
            id: 'email',
            label: 'Email',
            type: 'email',
            placeholder: 'you@example.com',
            value: email,
            disabled: requestDisabled,
            onChange: setEmail,
        },
    ]

    useEffect(() => {
        if (cooldown === 0) {
            return
        }

        const timeoutId = window.setTimeout(() => {
            setCooldown((currentCooldown) => Math.max(currentCooldown - 1, 0))
        }, 1000)

        return () => {
            window.clearTimeout(timeoutId)
        }
    }, [cooldown])

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setErrorMessage('')
        setSuccessMessage('')

        if (!email.trim()) {
            setErrorMessage('Enter your email first.')
            return
        }

        setLoading(true)

        try {
            await sendPasswordResetEmail(email.trim())

            setSuccessMessage(
                'If this email exists, a password reset link will be sent.'
            )

            setCooldown(resetCooldownSeconds)
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthCard
            title="Reset password"
            description="Enter your email and we’ll send you a reset link."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map((field) => (
                    <AuthInputField key={field.id} {...field} />
                ))}

                <AuthMessage message={errorMessage} type="error" />
                <AuthMessage message={successMessage} type="success" />

                <Button type="submit" className="w-full" disabled={requestDisabled}>
                    {loading
                        ? 'Sending reset link...'
                        : cooldown > 0
                          ? `Try again in ${cooldown}s`
                          : 'Send reset link'}
                </Button>

                <AuthFooterLink
                    text="Remembered your password?"
                    linkText="Login"
                    to="/login"
                />
            </form>
        </AuthCard>
    )
}