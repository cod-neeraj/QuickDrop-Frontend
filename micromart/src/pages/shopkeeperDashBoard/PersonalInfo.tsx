import { useState, useEffect } from "react";
import { Camera, Save, Store, X } from "lucide-react";
import axios from "axios";

/* ---------------- Types ---------------- */
interface SellerInfoType {
  sellerId: string;
  phoneNumber: string;
  name: string;
  bio: string;
  shopName: string;
  gstNumber: string;
  timings: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  imageUrls: string[];
}

const initialState: SellerInfoType = {
  sellerId: "",
  phoneNumber: "",
  name: "",
  bio: "",
  shopName: "",
  gstNumber: "",
  timings: "",
  street: "",
  city: "",
  state: "",
  country: "",
  zipCode: "",
  imageUrls: [],
};

/* ================= Component ================= */
const SellerInfo = () => {
  const [formData, setFormData] = useState(initialState);
  const [shopImages, setShopImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  /* -------- Fetch -------- */
  useEffect(() => {
    const fetchSellerInfo = async () => {
      try {
        const res = await axios.get(
          "http://localhost:9090/seller/get-personal-Info",
          { withCredentials: true }
        );

        if (res.data.success) {
          setFormData(res.data.data);
          setExistingImages(res.data.data.imageUrls || []);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSellerInfo();
  }, []);

  /* -------- Input -------- */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  /* -------- Select Images -------- */
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (existingImages.length + shopImages.length + files.length > 3) {
      alert("Maximum 3 images allowed");
      return;
    }

    setShopImages((prev) => [...prev, ...Array.from(files)]);
  };

  /* -------- Remove -------- */
  const handleRemoveImage = (idx: number, existing = false) => {
    existing
      ? setExistingImages((p) => p.filter((_, i) => i !== idx))
      : setShopImages((p) => p.filter((_, i) => i !== idx));
  };

  const uploadImages = async () => {
    if (shopImages.length === 0) return;

    setUploading(true);

    try {

      console.log("Requesting upload URLs for images:", shopImages);
      const res = await axios.post(
        "http://localhost:9091/image/seller-personal-image-upload-url",
        shopImages.map((file) => ({
          fileName: file.name,
          fileType: file.type,
        }))
      );

      const uploadData = res.data;

      const uploadPromises = uploadData.map((item: any, index: number) =>
        axios.put(item.uploadUrl, shopImages[index], {
          headers: {
            "Content-Type": shopImages[index].type,
          },
        })
      );

      await Promise.all(uploadPromises);

      const urls = uploadData.map((item: any) => item.fileUrl);

      setExistingImages((prev) => [...prev, ...urls]);
      setShopImages([]);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  /* -------- Save -------- */
  const handleSave = async () => {
    await axios.post(
      "http://localhost:9090/seller/personal-Info",
      { ...formData, imageUrls: existingImages },
      { withCredentials: true }
    );
    alert("Saved successfully");
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Store className="h-6 w-6 text-[#3674B5]" />
        <h2 className="text-xl font-semibold text-[#3674B5]">
          Seller Information
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Images */}
        <Section
          className="col-span-4"
          title="Shop Images"
          description="Upload up to 3 images of your shop"
        >
          <div className="grid grid-cols-2 gap-3">
            {[...existingImages, ...shopImages.map((f) => URL.createObjectURL(f))].map(
              (img, i) => (
                <div key={i} className="relative group">
                  <img
                    src={img}
                    className="h-24 w-full object-cover rounded-lg border"
                  />
                  <button
                    onClick={() =>
                      i < existingImages.length
                        ? handleRemoveImage(i, true)
                        : handleRemoveImage(i - existingImages.length)
                    }
                    className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )
            )}
          </div>

          <label className="mt-4 block cursor-pointer border rounded-lg py-2 text-center text-sm hover:bg-[#F5F0CD]">
            <Camera className="inline h-4 w-4 mr-1" />
            Add Images
            <input type="file" hidden multiple onChange={handleImageSelect} />
          </label>

          {shopImages.length > 0 && (
            <button
              onClick={uploadImages}
              disabled={uploading}
              className="mt-3 w-full bg-[#3674B5] text-white py-2 rounded-lg text-sm"
            >
              {uploading ? "Uploading..." : "Upload Images"}
            </button>
          )}
        </Section>

        {/* Right Content */}
        <div className="col-span-8 space-y-6">
          <Section title="Basic Information" description="Personal and shop identification details">
            <div className="grid grid-cols-3 gap-6">
              <Input label="Shop Name" name="shopName" value={formData.shopName} onChange={handleInputChange} />
              <Input label="Owner Name" name="name" value={formData.name} onChange={handleInputChange} />
              <Input label="Phone Number" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} />
            </div>
          </Section>

          <Section title="Business Details" description="Legal and operational information">
            <div className="grid grid-cols-3 gap-6">
              <Input label="GST Number" name="gstNumber" value={formData.gstNumber} onChange={handleInputChange} />
              <Input label="Shop Timings" name="timings" value={formData.timings} onChange={handleInputChange} />
            </div>
          </Section>

          <Section title="Location" description="Where your shop is located">
            <div className="grid grid-cols-3 gap-6">
              <Input label="Street" name="street" value={formData.street} onChange={handleInputChange} />
              <Input label="City" name="city" value={formData.city} onChange={handleInputChange} />
              <Input label="State" name="state" value={formData.state} onChange={handleInputChange} />
              <Input label="Country" name="country" value={formData.country} onChange={handleInputChange} />
              <Input label="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleInputChange} />
            </div>
          </Section>

          <Section title="About the Shop" description="Short description visible to customers">
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3674B5]"
            />
          </Section>

          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="bg-[#3674B5] text-white px-6 py-2 rounded-lg flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= Reusable ================= */
const Section = ({
  title,
  description,
  children,
  className = "",
}: any) => (
  <div className={`border rounded-xl p-6 space-y-4 ${className}`}>
    <div>
      <h3 className="text-sm font-semibold text-[#3674B5]">{title}</h3>
      {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
    </div>
    {children}
  </div>
);

const Input = ({ label, ...props }: any) => (
  <div>
    <label className="text-xs font-medium mb-1 block">{label}</label>
    <input
      {...props}
      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3674B5]"
    />
  </div>
);

export default SellerInfo;