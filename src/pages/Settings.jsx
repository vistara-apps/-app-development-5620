import React from 'react'
import { Key, CreditCard, Bell, Shield, User } from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = React.useState('profile')

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'api-keys', name: 'API Keys', icon: Key },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-2 text-gray-600">
          Manage your account and application preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="mr-3 h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && <ProfileSettings />}
          {activeTab === 'api-keys' && <APIKeysSettings />}
          {activeTab === 'billing' && <BillingSettings />}
          {activeTab === 'notifications' && <NotificationSettings />}
          {activeTab === 'security' && <SecuritySettings />}
        </div>
      </div>
    </div>
  )
}

function ProfileSettings() {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Settings</h3>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input
              type="text"
              defaultValue="John"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <input
              type="text"
              defaultValue="Doe"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            defaultValue="john@example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="flex justify-end">
          <button className="btn-primary px-4 py-2">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

function APIKeysSettings() {
  const [keys, setKeys] = React.useState([
    { id: 1, name: 'OpenAI API Key', value: 'sk-***************', lastUsed: '2 hours ago' },
    { id: 2, name: 'Anthropic API Key', value: 'sk-ant-***************', lastUsed: '1 day ago' },
  ])

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">API Keys</h3>
        <button className="btn-primary px-4 py-2">
          Add New Key
        </button>
      </div>
      
      <div className="space-y-4">
        {keys.map((key) => (
          <div key={key.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
            <div>
              <h4 className="font-medium text-gray-900">{key.name}</h4>
              <p className="text-sm text-gray-500">{key.value}</p>
              <p className="text-xs text-gray-400">Last used: {key.lastUsed}</p>
            </div>
            <div className="flex space-x-2">
              <button className="btn-secondary px-3 py-1 text-sm">
                Edit
              </button>
              <button className="text-red-600 hover:text-red-800 px-3 py-1 text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BillingSettings() {
  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Plan</h3>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xl font-semibold text-gray-900">Free Plan</h4>
            <p className="text-gray-600">2 models, basic metrics</p>
          </div>
          <button className="btn-primary px-4 py-2">
            Upgrade to Pro
          </button>
        </div>
      </div>

      {/* Usage */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage This Month</h3>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span>API Requests</span>
            <span className="font-medium">2,450 / 5,000</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '49%' }} />
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            name: 'Free',
            price: '$0',
            features: ['2 models', 'Basic metrics', 'Community support'],
            current: true
          },
          {
            name: 'Pro',
            price: '$10',
            features: ['5 models', 'Detailed analytics', 'Email support', 'API integration'],
            current: false
          },
          {
            name: 'Business',
            price: '$30',
            features: ['Unlimited models', 'Advanced analytics', 'Priority support', 'Team features'],
            current: false
          }
        ].map((plan) => (
          <div key={plan.name} className={`card p-6 ${plan.current ? 'ring-2 ring-primary' : ''}`}>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-gray-900">{plan.name}</h4>
              <div className="mt-2">
                <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-gray-600">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <button className={`mt-6 w-full px-4 py-2 rounded-md ${
                plan.current 
                  ? 'bg-gray-100 text-gray-600 cursor-not-allowed' 
                  : 'btn-primary'
              }`}>
                {plan.current ? 'Current Plan' : 'Choose Plan'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NotificationSettings() {
  const [settings, setSettings] = React.useState({
    emailAlerts: true,
    performanceUpdates: false,
    securityAlerts: true,
    marketingEmails: false,
  })

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
      
      <div className="space-y-4">
        {Object.entries(settings).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </h4>
              <p className="text-sm text-gray-500">
                Get notified about important updates
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={value}
                onChange={(e) => setSettings(prev => ({ ...prev, [key]: e.target.checked }))}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Password</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button className="btn-primary px-4 py-2">
            Update Password
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Two-Factor Authentication</h3>
        <p className="text-gray-600 mb-4">
          Add an extra layer of security to your account
        </p>
        <button className="btn-secondary px-4 py-2">
          Enable 2FA
        </button>
      </div>
    </div>
  )
}