import { Link } from 'react-router'

type AuthFooterLinkProps = {
    text: string
    linkText: string
    to: string
}

export function AuthFooterLink({ text, linkText, to }: AuthFooterLinkProps) {
    return (
        <p className="text-center text-sm text-muted-foreground">
            {text}{' '}
            <Link
                to={to}
                className="font-medium text-primary underline-offset-4 hover:underline"
            >
                {linkText}
            </Link>
        </p>
    )
}