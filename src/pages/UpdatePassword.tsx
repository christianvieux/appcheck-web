import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import { Button } from '@/shadcn/button'
import { AuthCard } from '@/components/auth/AuthCard'
import {
    AuthInputField,
    type AuthInputFieldProps,
} from '@/components/auth/AuthInputField'
import { AuthMessage } from '@/components/auth/AuthMessage'

import { supabase } from '@/services/supabase'
import { logoutUser, updateUserPassword } from '@/services/auth'

export function UpdatePassword() {
    const navigate = useNavigate()

    const [sessionLoading, setSessionLoading] = useState(true)
    const [hasRecoverySession, setHasRecoverySession] = useState(false)

    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        let mounted = true

        async function checkSession() {
            const { data } = await supabase.auth.getSession()

            if (!mounted) {
                return
            }

            setHasRecoverySession(Boolean(data.session))
            setSessionLoading(false)
        }

        checkSession()

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (!mounted) {
                return
            }

            if (event === 'PASSWORD_RECOVERY') {
                setHasRecoverySession(true)
                setSessionLoading(false)
                return
            }

            setHasRecoverySession(Boolean(session))
            setSessionLoading(false)
        })

        return () => {
            mounted = false
            subscription.unsubscribe()
        }
    }, [])

    const fields: AuthInputFieldProps[] = [
        {
            id: 'password',
            label: 'New password',
            type: 'password',
            placeholder: 'Minimum 6 characters',
            value: password,
            disabled: loading,
            onChange: setPassword,
        },
        {
            id: 'confirm-password',
            label: 'Confirm new password',
            type: 'password',
            placeholder: 'Repeat new password',
            value: confirmPassword,
            disabled: loading,
            onChange: setConfirmPassword,
        },
    ]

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

        setLoading(true)

        try {
            await updateUserPassword(password)
            await logoutUser()

            setSuccessMessage('Password updated. You can now log in.')

            window.setTimeout(() => {
                navigate('/login')
            }, 1200)
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setLoading(false)
        }
    }

    if (sessionLoading) {
        return (
            <AuthCard
                title="Checking reset link"
                description="Give it a second while we verify the password reset session."
            >
                <p className="text-sm text-muted-foreground">Loading...</p>
            </AuthCard>
        )
    }

    if (!hasRecoverySession) {
        return (
            <AuthCard
                title="Invalid reset link"
                description="This password reset link is missing, expired, or opened on the wrong device."
            >
                <div className="space-y-5">
                    <AuthMessage
                        type="error"
                        message="Request a new password reset link and open it on the same device where you want to reset your password."
                    />

                    <Link
                        to="/forgot-password"
                        className="block rounded-md bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground"
                    >
                        Request new reset link
                    </Link>
                </div>
            </AuthCard>
        )
    }

    return (
        <AuthCard
            title="Update password"
            description="Enter your new password."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map((field) => (
                    <AuthInputField key={field.id} {...field} />
                ))}

                <AuthMessage message={errorMessage} type="error" />
                <AuthMessage message={successMessage} type="success" />

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Updating password...' : 'Update password'}
                </Button>
            </form>
        </AuthCard>
    )
}