import React from 'react'
import { Plus, Settings, Play, Trash2, Copy } from 'lucide-react'
import { useStore } from '../store/useStore'
import Configurator from '../components/Configurator'

export default function Integrations() {
  const { userConfigs, models, deleteUserConfig } = useStore()
  const [showConfigurator, setShowConfigurator] = React.useState(false)
  const [selectedModel, setSelectedModel] = React.useState(null)
  const [taskName, setTaskName] = React.useState('')

  const handleCreateIntegration = () => {
    if (!selectedModel || !taskName) return
    setShowConfigurator(true)
  }

  const handleDeleteConfig = (configId) => {
    if (confirm('Are you sure you want to delete this configuration?')) {
      deleteUserConfig(configId)
    }
  }

  const getModelName = (modelId) => {
    return models.find(m => m.modelId === modelId)?.name || modelId
  }

  const generateCodeSnippet = (config) => {
    const model = models.find(m => m.modelId === config.modelId)
    return `// ${config.taskId} using ${model?.name}
const response = await openai.chat.completions.create({
  model: "${config.modelId}",
  messages: [{ role: "user", content: "Your prompt here" }],
  temperature: ${config.settings.temperature},
  max_tokens: ${config.settings.max_tokens},
  top_p: ${config.settings.top_p}
});`
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-gray-900">Integrations</h1>
        <p className="mt-2 text-gray-600">
          Manage your AI model configurations and integrations
        </p>
      </div>

      {/* Create New Integration */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Create New Integration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Name
            </label>
            <input
              type="text"
              placeholder="e.g., Blog Post Generation"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              AI Model
            </label>
            <select
              value={selectedModel?.modelId || ''}
              onChange={(e) => setSelectedModel(models.find(m => m.modelId === e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select a model...</option>
              {models.map((model) => (
                <option key={model.modelId} value={model.modelId}>
                  {model.name} - {model.provider}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleCreateIntegration}
              disabled={!selectedModel || !taskName}
              className="btn-primary px-4 py-2 w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-4 w-4 mr-2" />
              Configure
            </button>
          </div>
        </div>
      </div>

      {/* Existing Configurations */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Your Configurations ({userConfigs.length})
        </h3>
        
        {userConfigs.length === 0 ? (
          <div className="card p-12 text-center">
            <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">
              No configurations yet
            </h4>
            <p className="text-gray-600">
              Create your first AI model configuration to get started
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {userConfigs.map((config) => (
              <div key={config.configId} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {config.taskId}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {getModelName(config.modelId)}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Play className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteConfig(config.configId)}
                      className="p-2 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Temperature:</span>
                      <span className="ml-2 font-medium">{config.settings.temperature}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Max Tokens:</span>
                      <span className="ml-2 font-medium">{config.settings.max_tokens}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Top P:</span>
                      <span className="ml-2 font-medium">{config.settings.top_p}</span>
                    </div>
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Code Snippet</span>
                      <button 
                        onClick={() => navigator.clipboard.writeText(generateCodeSnippet(config))}
                        className="text-primary hover:text-primary-600"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <pre className="text-xs bg-gray-50 p-3 rounded-md overflow-x-auto">
                      <code>{generateCodeSnippet(config)}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Configurator Modal */}
      {showConfigurator && (
        <Configurator
          variant="modal"
          isOpen={showConfigurator}
          onClose={() => setShowConfigurator(false)}
          model={selectedModel}
          taskId={taskName}
        />
      )}
    </div>
  )
}