import { CopyButton } from './CopyButton'

/** A code block that scrolls inside itself, with a copy button for its exact text. */
export function CodeBlock({ code, comment }: { code: string; comment?: string }) {
    return (
        <div className="cblock">
            <pre className="code">{comment ? <span className="c">{comment + '\n'}</span> : null}{code}</pre>
            <CopyButton text={code} />
        </div>
    )
}
