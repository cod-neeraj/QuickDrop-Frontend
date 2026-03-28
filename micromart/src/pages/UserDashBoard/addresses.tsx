import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashBoardLayout";
import type { UserAddress } from "../../types/UserAddress";

const Addresses = () => {
  const [loading, setLoading] = useState(false);
  const [addresses, setAddresses] = useState<UserAddress[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
    isDefault: false,
  });

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:9090/customer/getAddressList", {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setAddresses(json.data || []);
    } catch (err: any) {
      console.error("Fetch failed:", err);
      alert("\u26A0\uFE0F " + (err.message || "Failed to fetch addresses"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSaveAddress = async () => {
    if (!formData.street || !formData.city || !formData.zipCode) {
      alert("Please fill in required fields.");
      return;
    }

    console.log("Saving address with data:", formData);
    const url = isEditing && editingId
      ? `http://localhost:9090/user/updateAddress/${editingId}`
      : "http://localhost:9090/customer/create-address";
    const method = isEditing ? "PUT" : "POST";

    try {
      console.log("Saving address with data:", formData);
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to save address");
      const data = await res.json();

      // Refresh list instead of manually updating state to avoid blank screen
      await fetchAddresses();

      setFormData({
        street: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
        isDefault: false,
      });
      setShowForm(false);
      setEditingId(null);
      setIsEditing(false);
    } catch (err: any) {
      console.error(err);
      alert("\u274C Failed to save address: " + (err.message || ""));
    }
  };

  const handleDelete = async (id: string | number) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;

    try {
      const res = await fetch(`http://localhost:9090/customer/delete-address/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to delete address");

      setAddresses(prev => prev.filter(addr => addr.id !== id));
      alert("✅ Address deleted successfully");
    } catch (err: any) {
      console.error(err);
      alert("\u274C Failed to delete address: " + (err.message || ""));
    }
  };

  const handleEditClick = (address: UserAddress) => {
    setFormData({
      street: address.street,
      city: address.city,
      state: address.state,
      country: address.country,
      zipCode: address.zipCode,
      isDefault: address.isDefault,
    });
    setEditingId(address.id);
    setIsEditing(true);
    setShowForm(true);
  };

  return (
    
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-lg p-6">
          <h1 className="text-3xl font-bold mb-2">Saved Addresses</h1>
          <p className="text-blue-100">Manage your delivery addresses</p>
        </div>

        {/* Addresses List */}
        {loading ? (
          <p>Loading...</p>
        ) : addresses.length === 0 ? (
          <p className="text-gray-500">No addresses found. Please add one!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addresses.map(address => (
              <div
                key={address.id}
                className="bg-white rounded-lg border shadow-md hover:shadow-lg p-5 flex flex-col justify-between"
              >
                <div className="text-sm space-y-1 mb-4">
                  <p className="font-semibold text-gray-900">{address.street}</p>
                  <p className="text-gray-700">{address.city}, {address.state}</p>
                  <p className="text-gray-700">{address.country} - {address.zipCode}</p>
                </div>
                <div className="flex justify-between items-center mt-auto">
                  {address.isDefault && (
                    <span className="text-xs bg-[#FADA7A] text-[#3674B5] px-2 py-1 rounded-full">
                      Default
                    </span>
                  )}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditClick(address)}
                      className="text-[#578FCA] border border-[#578FCA] hover:bg-[#578FCA] hover:text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(address.id)}
                      className="text-red-600 border border-red-400 hover:bg-red-50 px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add / Edit Form */}
        {showForm && (
          <div className="bg-white border p-6 rounded-lg shadow-md space-y-4">
            <h2 className="text-xl font-semibold text-[#3674B5]">{isEditing ? "Edit Address" : "New Address"}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["street", "city", "state", "country", "zipCode"].map(field => (
                <input
                  key={field}
                  name={field}
                  value={(formData as any)[field]}
                  onChange={handleInputChange}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  className="border p-2 rounded"
                />
              ))}
              <label className="flex items-center space-x-2 col-span-full">
                <input type="checkbox" name="isDefault" checked={formData.isDefault} onChange={handleInputChange} />
                <span>Set as Default</span>
              </label>
            </div>
            <div className="flex space-x-4">
              <button className="bg-[#578FCA] text-white py-2 px-4 rounded hover:bg-[#3674B5]" onClick={handleSaveAddress}>
                {isEditing ? "Update Address" : "Save Address"}
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded" onClick={() => { setShowForm(false); setIsEditing(false); setEditingId(null); }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Add New Address Button */}
        {!showForm && (
          <div
            className="border-2 border-dashed border-[#578FCA] hover:border-[#3674B5] rounded-lg p-8 text-center cursor-pointer"
            onClick={() => { setFormData({ street: "", city: "", state: "", country: "", zipCode: "", isDefault: false }); setIsEditing(false); setEditingId(null); setShowForm(true); }}
          >
            <div className="bg-[#F5F0CD] p-4 rounded-full mx-auto mb-4 w-fit">
              <svg className="w-8 h-8 text-[#3674B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#3674B5] mb-2">Add New Address</h3>
            <p className="text-gray-600">Add a new delivery address to your account</p>
          </div>
        )}
      </div>
  );
};

export default Addresses;
