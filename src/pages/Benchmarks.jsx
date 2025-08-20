import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useStore } from '../store/useStore'
import BenchmarkTable from '../components/BenchmarkTable'

export default function Benchmarks() {
  const { benchmarks, models } = useStore()
  const [selectedMetric, setSelectedMetric] = React.useState('response_time')

  const metrics = [
    { value: 'response_time', label: 'Response Time' },
    { value: 'quality_score', label: 'Quality Score' },
    { value: 'cost_efficiency', label: 'Cost Efficiency' },
  ]

  // Aggregate data for charts
  const chartData = React.useMemo(() => {
    const modelPerformance = {}
    
    models.forEach(model => {
      modelPerformance[model.modelId] = {
        name: model.name,
        response_time: model.performanceMetrics.averageResponseTime,
        quality_score: model.performanceMetrics.qualityScore,
        cost_efficiency: model.performanceMetrics.costEfficiency,
      }
    })
    
    return Object.values(modelPerformance)
  }, [models])

  const filteredBenchmarks = benchmarks.filter(
    benchmark => benchmark.metricName === selectedMetric
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-gray-900">Benchmarks</h1>
        <p className="mt-2 text-gray-600">
          Compare AI model performance across different metrics
        </p>
      </div>

      {/* Metric Selector */}
      <div className="flex flex-wrap gap-2">
        {metrics.map((metric) => (
          <button
            key={metric.value}
            onClick={() => setSelectedMetric(metric.value)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedMetric === metric.value
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {metric.label}
          </button>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {metrics.find(m => m.value === selectedMetric)?.label} Comparison
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar 
              dataKey={selectedMetric} 
              fill="hsl(220, 88%, 50%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Benchmarks */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Detailed Benchmark Results
        </h3>
        <BenchmarkTable benchmarks={benchmarks} />
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Fastest Model
          </h4>
          <div className="mt-2">
            <div className="text-2xl font-semibold text-gray-900">
              Claude 3 Haiku
            </div>
            <div className="text-sm text-gray-600">0.8s avg response</div>
          </div>
        </div>
        
        <div className="card p-6">
          <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Highest Quality
          </h4>
          <div className="mt-2">
            <div className="text-2xl font-semibold text-gray-900">
              GPT-4
            </div>
            <div className="text-sm text-gray-600">9.2/10 quality score</div>
          </div>
        </div>
        
        <div className="card p-6">
          <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Most Cost Efficient
          </h4>
          <div className="mt-2">
            <div className="text-2xl font-semibold text-gray-900">
              Claude 3 Haiku
            </div>
            <div className="text-sm text-gray-600">9.8/10 efficiency</div>
          </div>
        </div>
      </div>
    </div>
  )
}