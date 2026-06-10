type AuthMessageProps = {
    message: string
    type: 'error' | 'success'
}

const messageStyles = {
    error: 'border-destructive/30 bg-destructive/10 text-destructive',
    success: 'border-success/30 bg-success/10 text-success',
}

export function AuthMessage({ message, type }: AuthMessageProps) {
    if (!message) {
        return null
    }

    return (
        <p className={`rounded-md border p-3 text-sm ${messageStyles[type]}`}>
            {message}
        </p>
    )
}