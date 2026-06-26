import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'

declare global {
  interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
  }
}

export default function InstallPrompt() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as BeforeInstallPromptEvent)
      setVisible(true)
    }

    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!promptEvent) return
    setVisible(false)
    promptEvent.prompt()
    const choice = await promptEvent.userChoice
    if (choice.outcome === 'accepted') {
      console.log('User installed Savr')
    }
  }

  if (!visible || !promptEvent) {
    return null
  }

  return (
    <div className="mx-auto mt-4 max-w-7xl rounded-[2rem] border border-[var(--border)] bg-[var(--card-soft)] px-6 py-4 text-[var(--text)] shadow-neu backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sage-700">Install Savr</p>
          <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
            Add the app to your device for offline access, fast launches, and a premium installable experience.
          </p>
        </div>
        <button
          type="button"
          onClick={handleInstall}
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          <ArrowDown className="h-4 w-4" />
          Install app
        </button>
      </div>
    </div>
  )
}
