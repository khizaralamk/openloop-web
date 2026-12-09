/** Copies text to the clipboard. Uses the Clipboard API, with a textarea fallback for older browsers. */
export async function copyText(text: string, clipboard: Pick<Clipboard, 'writeText'> | undefined = globalThis.navigator?.clipboard, doc: Document | undefined = globalThis.document): Promise<boolean> {
    try {
        if (clipboard) {
            await clipboard.writeText(text)
            return true
        }
    } catch {
        // fall through to the textarea fallback
    }
    if (!doc) return false
    const area = doc.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    doc.body.appendChild(area)
    area.select()
    const ok = doc.execCommand?.('copy') ?? false
    doc.body.removeChild(area)
    return ok
}
