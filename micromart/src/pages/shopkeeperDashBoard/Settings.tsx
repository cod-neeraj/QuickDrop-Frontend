import { useState } from "react"
import { 
  Settings as SettingsIcon, 
  Save, 
  Bell, 
  Shield, 
  Palette, 
  Database 
} from "lucide-react"

const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    lowStockAlerts: true,
    orderNotifications: true,
    weeklyReports: true,
    darkMode: false,
    autoBackup: true,
    twoFactorAuth: false
  })

  const handleToggle = (setting: string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }))
  }

  const handleSave = () => {
    alert("Settings Saved ✅ Your preferences have been updated.")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center space-x-2 mb-6">
        <SettingsIcon className="h-6 w-6 text-blue-600" />
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      {/* Card Wrapper */}
      <div className="space-y-6">
        {/* Notifications */}
        <div className="bg-white shadow-md rounded-lg border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold">Notifications</h2>
          </div>
          <p className="text-gray-500 mb-4">Manage how you receive notifications about your shop</p>

          {[
            { key: "emailNotifications", label: "Email Notifications", desc: "Receive notifications via email" },
            { key: "smsNotifications", label: "SMS Notifications", desc: "Receive notifications via text message" },
            { key: "lowStockAlerts", label: "Low Stock Alerts", desc: "Get notified when products are running low" },
            { key: "orderNotifications", label: "New Order Notifications", desc: "Get notified about new orders immediately" },
            { key: "weeklyReports", label: "Weekly Reports", desc: "Receive weekly business performance reports" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-3 border-t first:border-t-0">
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
              <input 
                type="checkbox"
                checked={settings[item.key as keyof typeof settings]}
                onChange={() => handleToggle(item.key)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
          ))}
        </div>

        {/* Security */}
        <div className="bg-white shadow-md rounded-lg border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold">Security</h2>
          </div>
          <p className="text-gray-500 mb-4">Manage your account security settings</p>

          <div className="space-y-4">
            <div>
              <label className="block font-medium">Current Password</label>
              <input type="password" className="w-full border rounded-lg p-2 mt-1" placeholder="Enter current password" />
            </div>
            <div>
              <label className="block font-medium">New Password</label>
              <input type="password" className="w-full border rounded-lg p-2 mt-1" placeholder="Enter new password" />
            </div>
            <div>
              <label className="block font-medium">Confirm New Password</label>
              <input type="password" className="w-full border rounded-lg p-2 mt-1" placeholder="Confirm new password" />
            </div>
          </div>

          <div className="flex items-center justify-between py-4 border-t mt-4">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-gray-500">Add an extra layer of security</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={() => handleToggle("twoFactorAuth")}
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          <button className="w-full border rounded-lg py-2 mt-3 hover:bg-gray-100">Change Password</button>
        </div>

        {/* Appearance */}
        <div className="bg-white shadow-md rounded-lg border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Palette className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold">Appearance</h2>
          </div>
          <p className="text-gray-500 mb-4">Customize your dashboard look</p>

          <div className="flex items-center justify-between py-3 border-t first:border-t-0">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-gray-500">Switch to dark theme</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle("darkMode")}
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          <div className="mt-4">
            <label className="block font-medium">Dashboard Language</label>
            <input type="text" defaultValue="English" className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div className="mt-4">
            <label className="block font-medium">Time Zone</label>
            <input type="text" defaultValue="UTC-5 (Eastern Time)" className="w-full border rounded-lg p-2 mt-1" />
          </div>
        </div>

        {/* Data & Backup */}
        <div className="bg-white shadow-md rounded-lg border p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Database className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold">Data & Backup</h2>
          </div>
          <p className="text-gray-500 mb-4">Manage your data & backup preferences</p>

          <div className="flex items-center justify-between py-3 border-t first:border-t-0">
            <div>
              <p className="font-medium">Automatic Backup</p>
              <p className="text-sm text-gray-500">Backup data daily</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.autoBackup}
              onChange={() => handleToggle("autoBackup")}
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          <div className="flex space-x-4 mt-4">
            <button className="flex-1 border rounded-lg py-2 hover:bg-gray-100">Export Data</button>
            <button className="flex-1 border rounded-lg py-2 hover:bg-gray-100">Import Data</button>
          </div>

          <div className="p-4 bg-gray-100 rounded-lg mt-4">
            <h4 className="font-medium mb-1">Last Backup</h4>
            <p className="text-sm text-gray-600">January 12, 2024 at 3:00 AM</p>
            <p className="text-sm text-gray-600">Next backup: January 13, 2024 at 3:00 AM</p>
          </div>
        </div>

        {/* Save Settings */}
        <div className="flex justify-end">
          <button 
            onClick={handleSave} 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <Save className="h-4 w-4" />
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
