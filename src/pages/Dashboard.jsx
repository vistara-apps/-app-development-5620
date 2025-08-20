import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, Zap, DollarSign, Clock } from 'lucide-react'
import { useStore } from '../store/useStore'
import ModelCard from '../components/ModelCard'

export default function Dashboard() {
  const { models, setSelectedModel } = useStore()

  const topModels = models.slice(0, 3)
  
  const performanceData = models.map(model => ({
    name: model.name,
    quality: model.performanceMetrics.qualityScore,
    speed: 10 - model.performanceMetrics.averageResponseTime, // Inverted for better visualization
    cost: model.performanceMetrics.costEfficiency,
  }))

  const usageData = [
    { day: 'Mon', requests: 120 },
    { day: 'Tue', requests: 150 },
    { day: 'Wed', requests: 180 },
    { day: 'Thu', requests: 160 },
    { day: 'Fri', requests: 200 },
    { day: 'Sat', requests: 90 },
    { day: 'Sun', requests: 80 },
  ]

  const stats = [
    {
      name: 'Active Models',
      value: models.length,
      change: '+2',
      changeType: 'positive',
      icon: Zap,
    },
    {
      name: 'Avg Response Time',
      value: '1.8s',
      change: '-0.2s',
      changeType: 'positive',
      icon: Clock,
    },
    {
      name: 'Monthly Cost',
      value: '$45.20',
      change: '+$5.20',
      changeType: 'negative',
      icon: DollarSign,
    },
    {
      name: 'API Requests',
      value: '2.4k',
      change: '+12%',
      changeType: 'positive',
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Overview of your AI model performance and usage
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Model Performance Comparison
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quality" fill="hsl(220, 88%, 50%)" name="Quality Score" />
              <Bar dataKey="speed" fill="hsl(140, 70%, 40%)" name="Speed Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Usage Chart */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Weekly API Usage
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="requests" stroke="hsl(220, 88%, 50%)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Models */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Top Performing Models
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topModels.map((model) => (
            <ModelCard
              key={model.modelId}
              model={model}
              onClick={setSelectedModel}
            />
          ))}
        </div>
      </div>
    </div>
  )
}