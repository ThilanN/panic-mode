import { useState } from 'react'
import type { Personality } from '../types'
import { DEFAULT_SETTINGS } from '../types'
import { useApp } from '../context/AppContext'
import { saveTasks, saveSettings } from '../services/storage'

export function Settings() {
  const { settings, updateSettings, tasks } = useApp()
  const [confirmClear, setConfirmClear] = useState(false)

  const enableNotifications = async () => {
    if (!('Notification' in window)) return
    const perm = await Notification.requestPermission()
    if (perm === 'granted') updateSettings({ notifications: true })
  }

  const onToggleNotifications = (on: boolean) => {
    if (on) void enableNotifications()
    else updateSettings({ notifications: false })
  }

  const clearAll = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    saveTasks([])
    saveSettings(DEFAULT_SETTINGS)
    window.location.reload()
  }

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <header>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-panic-muted">Tune the pressure. You asked for this.</p>
      </header>

      <section className="space-y-4 rounded-lg border border-panic-border bg-panic-surface p-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-panic-muted">Messaging</h2>
        <Toggle
          label="Dark humour"
          checked={settings.enableHumour}
          onChange={(v) => updateSettings({ enableHumour: v })}
        />
        <Toggle
          label="Aggressive pressure messages"
          checked={settings.enableAggressive}
          onChange={(v) => updateSettings({ enableAggressive: v })}
        />
        <label className="block text-sm">
          <span className="text-panic-muted">Message personality</span>
          <select
            className="mt-1 w-full rounded border border-panic-border bg-panic-surface-2 px-3 py-2"
            value={settings.personality}
            onChange={(e) => updateSettings({ personality: e.target.value as Personality })}
          >
            <option value="all">All styles</option>
            <option value="brutal">Brutal honesty</option>
            <option value="sarcastic">Sarcastic</option>
            <option value="clinical">Clinical</option>
          </select>
        </label>
      </section>

      <section className="space-y-4 rounded-lg border border-panic-border bg-panic-surface p-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-panic-muted">Panic thresholds (hours)</h2>
        <ThresholdInput
          label="Calm → Concerned above"
          value={settings.thresholds.calm}
          onChange={(v) => updateSettings({ thresholds: { ...settings.thresholds, calm: v } })}
        />
        <ThresholdInput
          label="Concerned → Warning above"
          value={settings.thresholds.concerned}
          onChange={(v) => updateSettings({ thresholds: { ...settings.thresholds, concerned: v } })}
        />
        <ThresholdInput
          label="Warning → Panic above"
          value={settings.thresholds.warning}
          onChange={(v) => updateSettings({ thresholds: { ...settings.thresholds, warning: v } })}
        />
        <ThresholdInput
          label="Panic → Doomsday above"
          value={settings.thresholds.panic}
          onChange={(v) => updateSettings({ thresholds: { ...settings.thresholds, panic: v } })}
        />
      </section>

      <section className="rounded-lg border border-panic-border bg-panic-surface p-4">
        <Toggle
          label="Browser notifications on level change"
          checked={settings.notifications}
          onChange={onToggleNotifications}
        />
      </section>

      <section className="rounded-lg border border-red-900/50 bg-red-950/20 p-4">
        <p className="text-sm text-red-200">
          Clear all data ({tasks.length} tasks). No undo.
        </p>
        <button
          type="button"
          onClick={clearAll}
          className={`mt-3 rounded px-4 py-2 text-sm font-semibold ${
            confirmClear ? 'bg-red-600 text-white' : 'border border-red-800 text-red-300'
          }`}
        >
          {confirmClear ? 'Yes, wipe everything' : 'Clear all data'}
        </button>
      </section>
    </div>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-sm">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4" />
    </label>
  )
}

function ThresholdInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <label className="flex items-center justify-between gap-2 text-sm">
      <span className="text-panic-muted">{label}</span>
      <input
        type="number"
        min={0.1}
        step={0.5}
        className="w-24 rounded border border-panic-border bg-panic-surface-2 px-2 py-1 text-right"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}
