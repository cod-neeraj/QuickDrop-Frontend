import DashboardLayout from "../components/dashBoardLayout";

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-lg p-6">
          <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
          <p className="text-blue-100">Customize your account preferences</p>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg border shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold text-[#3674B5]">Notifications</h2>
          </div>
          <div className="p-6 space-y-6">
            {[
              {
                id: "order-updates",
                title: "Order Updates",
                desc: "Get notified about order status changes",
                checked: true,
              },
              {
                id: "promotions",
                title: "Promotions & Offers",
                desc: "Receive promotional emails and special offers",
                checked: true,
              },
              {
                id: "wishlist-alerts",
                title: "Wishlist Alerts",
                desc: "Get notified when wishlist items go on sale",
                checked: false,
              },
              {
                id: "newsletter",
                title: "Newsletter",
                desc: "Weekly newsletter with new products and tips",
                checked: true,
              },
            ].map((item) => (
              <div className="flex items-center justify-between" key={item.id}>
                <div>
                  <label htmlFor={item.id} className="block font-medium text-base">
                    {item.title}
                  </label>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  id={item.id}
                  defaultChecked={item.checked}
                  className="w-5 h-5 accent-[#578FCA] rounded focus:ring-[#578FCA]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="bg-white rounded-lg border shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold text-[#3674B5]">Privacy & Security</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="profile-visibility" className="block font-medium text-base">
                  Profile Visibility
                </label>
                <p className="text-sm text-gray-600">Make your profile visible to other users</p>
              </div>
              <input type="checkbox" id="profile-visibility" className="w-5 h-5 accent-[#578FCA]" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="data-sharing" className="block font-medium text-base">
                  Data Sharing
                </label>
                <p className="text-sm text-gray-600">Share anonymized data to improve our services</p>
              </div>
              <input type="checkbox" id="data-sharing" defaultChecked className="w-5 h-5 accent-[#578FCA]" />
            </div>

            <div className="pt-4 border-t">
              <button className="bg-[#578FCA] hover:bg-[#3674B5] text-white px-4 py-2 rounded mr-3">
                Download My Data
              </button>
              <button className="border border-red-400 text-red-600 hover:bg-red-50 px-4 py-2 rounded">
                Delete Account
              </button>
            </div>
          </div>
        </div>

        {/* Language & Region */}
        <div className="bg-white rounded-lg border shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold text-[#3674B5]">Language & Region</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-base">Language</label>
                <div className="mt-2 p-3 bg-[#F5F0CD] rounded-lg">
                  <p className="text-[#3674B5] font-medium">English (US)</p>
                </div>
              </div>
              <div>
                <label className="block font-medium text-base">Currency</label>
                <div className="mt-2 p-3 bg-[#F5F0CD] rounded-lg">
                  <p className="text-[#3674B5] font-medium">USD ($)</p>
                </div>
              </div>
            </div>
            <button className="mt-2 border border-[#578FCA] text-[#578FCA] hover:bg-[#578FCA] hover:text-white px-4 py-2 rounded">
              Change Settings
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-lg border border-red-200 shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold text-red-600">Danger Zone</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
              <div>
                <h3 className="font-medium text-red-800">Deactivate Account</h3>
                <p className="text-sm text-red-600">Temporarily disable your account</p>
              </div>
              <button className="border border-red-400 text-red-600 hover:bg-red-100 px-4 py-2 rounded">
                Deactivate
              </button>
            </div>

            <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
              <div>
                <h3 className="font-medium text-red-800">Delete Account</h3>
                <p className="text-sm text-red-600">Permanently delete your account and all data</p>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
