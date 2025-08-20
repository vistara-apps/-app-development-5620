import React from 'react'
import { Clock, DollarSign, Star, Zap } from 'lucide-react'
import { cn } from '../lib/utils'
import { formatCurrency, getModelIcon } from '../lib/utils'

export default function ModelCard({ model, variant = 'default', onClick }) {
  const isCompact = variant === 'compact'
  
  const cardClasses = cn(
    'card p-6 cursor-pointer hover:shadow-lg transition-all duration-250 animate-fade-in',
    isCompact && 'p-4'
  )

  return (
    <div className={cardClasses} onClick={() => onClick?.(model)}>
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getModelIcon(model.category)}</div>
          <div>
            <h3 className={cn(
              'font-semibold text-gray-900',
              isCompact ? 'text-base' : 'text-lg'
            )}>
              {model.name}
            </h3>
            <p className="text-sm text-gray-500">{model.provider}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium">
            {model.performanceMetrics.qualityScore}
          </span>
        </div>
      </div>

      {!isCompact && (
        <p className="mt-3 text-sm text-gray-600">{model.description}</p>
      )}

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Response Time</p>
            <p className="text-sm font-medium">{model.performanceMetrics.averageResponseTime}s</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <DollarSign className="h-4 w-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Cost</p>
            <p className="text-sm font-medium">
              {model.costStructure.perToken 
                ? `${formatCurrency(model.costStructure.perToken)}/token`
                : `${formatCurrency(model.costStructure.perImage)}/image`
              }
            </p>
          </div>
        </div>
      </div>

      {!isCompact && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Cost Efficiency</span>
            <span>{model.performanceMetrics.costEfficiency}/10</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-accent h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${model.performanceMetrics.costEfficiency * 10}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-1">
        {model.supportedTasks.slice(0, isCompact ? 2 : 3).map((task) => (
          <span
            key={task}
            className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary-50 text-primary-700"
          >
            {task}
          </span>
        ))}
        {model.supportedTasks.length > (isCompact ? 2 : 3) && (
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
            +{model.supportedTasks.length - (isCompact ? 2 : 3)}
          </span>
        )}
      </div>
    </div>
  )
}