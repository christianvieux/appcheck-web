import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Button } from '@/shadcn/button'
import { AuthCard } from '@/components/auth/AuthCard'
import { AuthInputField, type AuthInputFieldProps } from '@/components/auth/AuthInputField'
import { AuthMessage } from '@/components/auth/AuthMessage'
import { AuthFooterLink } from '@/components/auth/AuthFooterLink'

import { loginUser } from '@/services/auth'

export function Login() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const isFormDisabled = loading

    const fields: AuthInputFieldProps[] = [
        {
            id: 'email',
            label: 'Email',
            type: 'email',
            placeholder: 'you@example.com',
            value: email,
            disabled: isFormDisabled,
            onChange: setEmail,
        },
        {
            id: 'password',
            label: 'Password',
            type: 'password',
            placeholder: 'Your password',
            value: password,
            disabled: isFormDisabled,
            onChange: setPassword,
        },
    ]

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setErrorMessage('')
        setLoading(true)

        try {
            await loginUser({ email, password })
            navigate('/')
        } catch (error) {
            setErrorMessage(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthCard title="Login" description="Sign in to your AppCheck account.">
            <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map((field) => (
                    <AuthInputField key={field.id} {...field} />
                ))}

                <AuthMessage message={errorMessage} type="error" />

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isFormDisabled}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </Button>

                <AuthFooterLink
                    text="Forgot your password?"
                    linkText="Reset it"
                    to="/forgot-password"
                />

                <AuthFooterLink
                    text="No account yet?"
                    linkText="Register"
                    to="/register"
                />
            </form>
        </AuthCard>
    )
}