'use client'
import { useEffect, useRef, useState } from 'react'
import { COPIED_MS } from '@/config/constants'
import { copyText } from '@/lib/copy'

/** A real button (keyboard and touch), copies `text` and says "Copied" for a moment. */
export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
    const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
    useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
    const onClick = async () => {
        const ok = await copyText(text)
        setState(ok ? 'copied' : 'failed')
        if (timer.current) clearTimeout(timer.current)
        timer.current = setTimeout(() => setState('idle'), COPIED_MS)
    }
    return (
        <button type="button" className="copybtn" onClick={onClick} aria-label={state === 'copied' ? 'Copied' : `${label} to clipboard`}>
            <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Press ⌘C' : label}</span>
        </button>
    )
}
