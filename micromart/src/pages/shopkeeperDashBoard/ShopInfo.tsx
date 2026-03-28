import { useState } from "react"
import { Store, Save, Clock, Phone, Mail, MapPin, Globe } from "lucide-react"

const ShopInfo = () => {
  const [shopData, setShopData] = useState({
    shopName: "John's Electronics Store",
    description: "Your trusted destination for quality electronics and accessories with excellent customer service.",
    category: "Electronics",
    email: "contact@johnselectronics.com",
    phone: "+1 (555) 987-6543",
    website: "www.johnselectronics.com",
    address: "456 Commerce Street",
    city: "New York",
    state: "NY",
    zipCode: "10002",
    openTime: "09:00",
    closeTime: "21:00",
    workingDays: "Monday - Saturday"
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setShopData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    alert("Shop Information Updated! ✅")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Store className="h-6 w-6 text-indigo-600" />
        <h1 className="text-2xl font-bold">Shop Information</h1>
      </div>

      {/* Basic Shop Info */}
      <div className="border rounded-xl shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold">Basic Information</h2>
        <p className="text-sm text-gray-500">Manage your shop's basic details</p>

        <div>
          <label className="block text-sm font-medium mb-1">Shop Name</label>
          <input
            type="text"
            name="shopName"
            value={shopData.shopName}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            name="description"
            rows={3}
            value={shopData.description}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <input
            type="text"
            name="category"
            value={shopData.category}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>
      </div>

      {/* Contact Information */}
      <div className="border rounded-xl shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Phone className="h-5 w-5" /> Contact Information
        </h2>
        <p className="text-sm text-gray-500">How customers can reach you</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 flex items-center gap-1">
              <Mail className="h-4 w-4" /> Email
            </label>
            <input
              type="email"
              name="email"
              value={shopData.email}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 flex items-center gap-1">
              <Phone className="h-4 w-4" /> Phone
            </label>
            <input
              type="text"
              name="phone"
              value={shopData.phone}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 flex items-center gap-1">
            <Globe className="h-4 w-4" /> Website
          </label>
          <input
            type="text"
            name="website"
            value={shopData.website}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>
      </div>

      {/* Location */}
      <div className="border rounded-xl shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <MapPin className="h-5 w-5" /> Location
        </h2>
        <p className="text-sm text-gray-500">Your shop's physical location</p>

        <div>
          <label className="block text-sm font-medium mb-1">Street Address</label>
          <input
            type="text"
            name="address"
            value={shopData.address}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input
              type="text"
              name="city"
              value={shopData.city}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">State</label>
            <input
              type="text"
              name="state"
              value={shopData.state}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">ZIP Code</label>
            <input
              type="text"
              name="zipCode"
              value={shopData.zipCode}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="border rounded-xl shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Clock className="h-5 w-5" /> Business Hours
        </h2>
        <p className="text-sm text-gray-500">When your shop is open</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Opening Time</label>
            <input
              type="time"
              name="openTime"
              value={shopData.openTime}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Closing Time</label>
            <input
              type="time"
              name="closeTime"
              value={shopData.closeTime}
              onChange={handleInputChange}
              className="w-full border rounded-md p-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Working Days</label>
          <input
            type="text"
            name="workingDays"
            value={shopData.workingDays}
            onChange={handleInputChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div className="p-4 bg-gray-100 rounded-lg">
          <h4 className="font-medium mb-2">Current Status</h4>
          <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-md text-sm font-medium">
            Open Now
          </span>
          <p className="text-sm text-gray-500 mt-1">
            Closes at {shopData.closeTime}
          </p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow"
        >
          <Save className="h-4 w-4" />
          Save Changes
        </button>
      </div>
    </div>
  )
}

export default ShopInfo
