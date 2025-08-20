import React from 'react'
import { X, Save, Play } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

export default function Configurator({ variant = 'modal', isOpen, onClose, model, taskId }) {
  const { addUserConfig, updateUserConfig } = useStore()
  const [config, setConfig] = React.useState({
    temperature: 0.7,
    max_tokens: 1000,
    top_p: 0.9,
    frequency_penalty: 0,
    presence_penalty: 0
  })

  const handleSave = () => {
    const newConfig = {
      userId: 'user-1', // In real app, get from auth
      modelId: model.modelId,
      taskId,
      settings: config
    }
    addUserConfig(newConfig)
    onClose?.()
  }

  const handleTest = () => {
    // In real app, this would make an API call to test the configuration
    alert('Test configuration (would make API call in real app)')
  }

  if (variant === 'modal' && !isOpen) return null

  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Configure {model?.name}
          </h3>
          <p className="text-sm text-gray-500">
            Task: {taskId}
          </p>
        </div>
        {variant === 'modal' && (
          <button
            onClick={onClose}
            className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Temperature
          </label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={config.temperature}
            onChange={(e) => setConfig(prev => ({ ...prev, temperature: parseFloat(e.target.value) }))}
            className="mt-1 block w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0 (Focused)</span>
            <span>{config.temperature}</span>
            <span>2 (Random)</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Max Tokens
          </label>
          <input
            type="number"
            min="1"
            max="4000"
            value={config.max_tokens}
            onChange={(e) => setConfig(prev => ({ ...prev, max_tokens: parseInt(e.target.value) }))}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Top P
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={config.top_p}
            onChange={(e) => setConfig(prev => ({ ...prev, top_p: parseFloat(e.target.value) }))}
            className="mt-1 block w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>{config.top_p}</span>
            <span>1</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Frequency Penalty
          </label>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={config.frequency_penalty}
            onChange={(e) => setConfig(prev => ({ ...prev, frequency_penalty: parseFloat(e.target.value) }))}
            className="mt-1 block w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>-2</span>
            <span>{config.frequency_penalty}</span>
            <span>2</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          onClick={handleTest}
          className="btn-secondary px-4 py-2"
        >
          <Play className="h-4 w-4 mr-2" />
          Test
        </button>
        <button
          onClick={handleSave}
          className="btn-primary px-4 py-2"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Configuration
        </button>
      </div>
    </div>
  )

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} />
          <div className="relative bg-white rounded-lg max-w-2xl w-full p-6 animate-slide-up">
            {content}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-6">
      {content}
    </div>
  )
}