import { create } from 'zustand'

// Mock data for AI models
const mockModels = [
  {
    modelId: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    category: 'text',
    description: 'Most capable GPT model, great for complex tasks',
    costStructure: { perToken: 0.03, perImage: null },
    apiEndpoint: 'https://api.openai.com/v1/chat/completions',
    apiKeyRequired: true,
    supportedTasks: ['text-generation', 'conversation', 'analysis'],
    performanceMetrics: {
      averageResponseTime: 2.1,
      qualityScore: 9.2,
      reliabilityScore: 9.5,
      costEfficiency: 7.8
    }
  },
  {
    modelId: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    category: 'text',
    description: 'Anthropic\'s most powerful model for complex reasoning',
    costStructure: { perToken: 0.015, perImage: null },
    apiEndpoint: 'https://api.anthropic.com/v1/messages',
    apiKeyRequired: true,
    supportedTasks: ['text-generation', 'analysis', 'reasoning'],
    performanceMetrics: {
      averageResponseTime: 1.8,
      qualityScore: 9.0,
      reliabilityScore: 9.3,
      costEfficiency: 8.2
    }
  },
  {
    modelId: 'dall-e-3',
    name: 'DALL-E 3',
    provider: 'OpenAI',
    category: 'image',
    description: 'Advanced image generation with high quality outputs',
    costStructure: { perToken: null, perImage: 0.04 },
    apiEndpoint: 'https://api.openai.com/v1/images/generations',
    apiKeyRequired: true,
    supportedTasks: ['image-generation'],
    performanceMetrics: {
      averageResponseTime: 8.5,
      qualityScore: 8.9,
      reliabilityScore: 9.1,
      costEfficiency: 7.5
    }
  },
  {
    modelId: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    category: 'text',
    description: 'Fast and cost-effective for most text tasks',
    costStructure: { perToken: 0.002, perImage: null },
    apiEndpoint: 'https://api.openai.com/v1/chat/completions',
    apiKeyRequired: true,
    supportedTasks: ['text-generation', 'conversation'],
    performanceMetrics: {
      averageResponseTime: 1.2,
      qualityScore: 8.1,
      reliabilityScore: 9.0,
      costEfficiency: 9.5
    }
  },
  {
    modelId: 'claude-3-haiku',
    name: 'Claude 3 Haiku',
    provider: 'Anthropic',
    category: 'text',
    description: 'Fast and lightweight for quick tasks',
    costStructure: { perToken: 0.00025, perImage: null },
    apiEndpoint: 'https://api.anthropic.com/v1/messages',
    apiKeyRequired: true,
    supportedTasks: ['text-generation', 'quick-analysis'],
    performanceMetrics: {
      averageResponseTime: 0.8,
      qualityScore: 7.5,
      reliabilityScore: 8.8,
      costEfficiency: 9.8
    }
  }
]

const mockBenchmarks = [
  {
    benchmarkId: 'bench-1',
    modelId: 'gpt-4',
    taskId: 'text-generation',
    metricName: 'response_time',
    metricValue: 2.1,
    timestamp: new Date('2024-01-15'),
    parameters: { temperature: 0.7, max_tokens: 1000 },
    notes: 'Average performance across 100 requests'
  },
  {
    benchmarkId: 'bench-2',
    modelId: 'claude-3-opus',
    taskId: 'text-generation',
    metricName: 'response_time',
    metricValue: 1.8,
    timestamp: new Date('2024-01-15'),
    parameters: { temperature: 0.7, max_tokens: 1000 },
    notes: 'Consistently fast responses'
  },
  {
    benchmarkId: 'bench-3',
    modelId: 'gpt-4',
    taskId: 'text-generation',
    metricName: 'quality_score',
    metricValue: 9.2,
    timestamp: new Date('2024-01-15'),
    parameters: { temperature: 0.7, max_tokens: 1000 },
    notes: 'Based on human evaluation'
  }
]

const mockConfigs = [
  {
    configId: 'config-1',
    userId: 'user-1',
    modelId: 'gpt-4',
    taskId: 'blog-generation',
    settings: { temperature: 0.7, max_tokens: 1500, top_p: 0.9 }
  },
  {
    configId: 'config-2',
    userId: 'user-1',
    modelId: 'claude-3-opus',
    taskId: 'analysis',
    settings: { temperature: 0.3, max_tokens: 2000 }
  }
]

export const useStore = create((set, get) => ({
  // Models state
  models: mockModels,
  selectedModel: null,
  filteredModels: mockModels,
  
  // Benchmarks state
  benchmarks: mockBenchmarks,
  
  // User configs state
  userConfigs: mockConfigs,
  
  // UI state
  activeTab: 'overview',
  searchQuery: '',
  selectedCategory: 'all',
  
  // Actions
  setSelectedModel: (model) => set({ selectedModel: model }),
  
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  setSearchQuery: (query) => {
    set({ searchQuery: query })
    get().filterModels()
  },
  
  setSelectedCategory: (category) => {
    set({ selectedCategory: category })
    get().filterModels()
  },
  
  filterModels: () => {
    const { models, searchQuery, selectedCategory } = get()
    let filtered = models
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(model => model.category === selectedCategory)
    }
    
    if (searchQuery) {
      filtered = filtered.filter(model => 
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    set({ filteredModels: filtered })
  },
  
  addUserConfig: (config) => {
    set(state => ({
      userConfigs: [...state.userConfigs, { ...config, configId: Date.now().toString() }]
    }))
  },
  
  updateUserConfig: (configId, updates) => {
    set(state => ({
      userConfigs: state.userConfigs.map(config =>
        config.configId === configId ? { ...config, ...updates } : config
      )
    }))
  },
  
  deleteUserConfig: (configId) => {
    set(state => ({
      userConfigs: state.userConfigs.filter(config => config.configId !== configId)
    }))
  }
}))