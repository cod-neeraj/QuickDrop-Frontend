import { useEffect, useState } from "react";
import type { User } from "../../types/User";
import { toast } from "react-hot-toast";

const PersonalInfoUser = () => {
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<User | null>(null);

  // Fetch personal info
  useEffect(() => {
    setLoading(true);

    fetch("http://localhost:9090/customer/getPersonalinfo", {
      method: "GET",
      credentials: "include",
    })
      .then(async (res) => {
        const text = await res.text();
        console.log("RESPONSE TEXT:", text);

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${text}`);
        }

        const data = text ? JSON.parse(text) : {};
        setUserData(data.data || null);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching personal info:", error.message);
        toast.error("Failed to load personal information");
        setLoading(false);
      });
  }, []);

  const updateUserInfo = () => {
    if (!userData) return;

    setLoading(true);

    fetch("http://localhost:9090/customer/update-PersonalInfo", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(userData),
    })
      .then(async (res) => {
        const text = await res.text();
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}:${text}`);
        }
        const data = text ? JSON.parse(text) : {};

        setUserData(data.data || userData);
        toast.success(data.message || "User information updated successfully!");
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error updating personal info:", error.message);
        toast.error("Failed to update user information");
        setLoading(false);
      });
  };

  if (loading && !userData) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[#3674B5] font-medium">
          Loading personal information...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-1">Personal Information</h1>
        <p className="text-blue-100">
          Manage your account details and preferences
        </p>
      </div>

      {/* Main Form Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column (Form) */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border">

          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold text-[#3674B5]">
              Account Details
            </h2>
          </div>

          <div className="px-6 py-6 space-y-5">

            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={userData?.name || ""}
                  onChange={(e) =>
                    userData && setUserData({ ...userData, name: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#578FCA]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={userData?.emailId || ""}
                  onChange={(e) =>
                    userData && setUserData({ ...userData, emailId: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#578FCA]"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <input
                  type="text"
                  value={userData?.gender || ""}
                  onChange={(e) =>
                    userData && setUserData({ ...userData, gender: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#578FCA]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={userData?.dob || ""}
                  onChange={(e) =>
                    userData && setUserData({ ...userData, dob: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#578FCA]"
                />
              </div>

            </div>

            {/* Save Button */}
            <div className="pt-4">
              <button
                disabled={loading}
                onClick={updateUserInfo}
                className="w-full bg-[#578FCA] hover:bg-[#3674B5] disabled:opacity-50 text-white font-medium py-2 px-4 rounded transition"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-lg shadow-sm border">

        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-[#3674B5]">
            Security Settings
          </h2>
        </div>

        <div className="space-y-4 p-6">

          <div className="flex justify-between items-center p-4 bg-[#F5F0CD] rounded-lg">
            <div>
              <h3 className="font-medium text-[#3674B5]">
                Password
              </h3>
              <p className="text-sm text-gray-600">
                Change your account password
              </p>
            </div>
            <button className="border border-[#3674B5] text-[#3674B5] hover:bg-[#3674B5] hover:text-white px-4 py-1 rounded transition">
              Change Password
            </button>
          </div>

          <div className="flex justify-between items-center p-4 bg-[#F5F0CD] rounded-lg">
            <div>
              <h3 className="font-medium text-[#3674B5]">
                Two-Factor Authentication
              </h3>
              <p className="text-sm text-gray-600">
                Add an extra layer of security
              </p>
            </div>
            <button className="border border-[#3674B5] text-[#3674B5] hover:bg-[#3674B5] hover:text-white px-4 py-1 rounded transition">
              Enable 2FA
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PersonalInfoUser;
