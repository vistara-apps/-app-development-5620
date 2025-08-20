import React from 'react'
import { ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '../lib/utils'

export default function BenchmarkTable({ benchmarks, variant = 'default' }) {
  const [sortField, setSortField] = React.useState('metricValue')
  const [sortDirection, setSortDirection] = React.useState('desc')

  const sortedBenchmarks = React.useMemo(() => {
    return [...benchmarks].sort((a, b) => {
      let aValue = a[sortField]
      let bValue = b[sortField]
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }
      
      if (sortDirection === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })
  }, [benchmarks, sortField, sortDirection])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const SortIcon = ({ field }) => (
    <ArrowUpDown className={cn(
      'h-4 w-4 ml-1',
      sortField === field ? 'text-primary' : 'text-gray-400'
    )} />
  )

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('modelId')}
              >
                <div className="flex items-center">
                  Model
                  <SortIcon field="modelId" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('taskId')}
              >
                <div className="flex items-center">
                  Task
                  <SortIcon field="taskId" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('metricName')}
              >
                <div className="flex items-center">
                  Metric
                  <SortIcon field="metricName" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('metricValue')}
              >
                <div className="flex items-center">
                  Value
                  <SortIcon field="metricValue" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('timestamp')}
              >
                <div className="flex items-center">
                  Date
                  <SortIcon field="timestamp" />
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedBenchmarks.map((benchmark, index) => (
              <tr key={benchmark.benchmarkId} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {benchmark.modelId}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {benchmark.taskId}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {benchmark.metricName.replace('_', ' ')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {typeof benchmark.metricValue === 'number' 
                      ? benchmark.metricValue.toFixed(2)
                      : benchmark.metricValue
                    }
                    {benchmark.metricName === 'response_time' && 's'}
                    {benchmark.metricName === 'quality_score' && '/10'}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {benchmark.timestamp.toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {Math.random() > 0.5 ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}