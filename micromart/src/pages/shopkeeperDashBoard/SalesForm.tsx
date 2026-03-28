import { useState } from "react";
import { Upload, Tag } from "lucide-react";

/* ================= Component ================= */

const SaleForm: React.FC = () => {
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [uploading, setUploading] = useState(false);
  const [imageMessage, setImageMessage] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  /* ✅ Image Upload */
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setImageMessage("");

    try {
      const res = await fetch("http://localhost:9091/image/upload-url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
        }),
      });

      
      const data = await res.json();
      console.log("Upload URL response:", data);
      console.log(file.type);

      const uploadRes = await fetch(data.uploadUrl, {
        method: "PUT",
        body: file,
      });

      console.log("Image upload response:", uploadRes);
      if (!uploadRes.ok) throw new Error("Upload failed");

      setImageUrl(data.fileUrl);
      setImageMessage("Image uploaded successfully");
    } catch (err) {
      console.error(err);
      setImageMessage("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  /* ✅ Submit */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitMessage("");

    if (!heading || !description || !imageUrl || !startDate || !endDate) {
      setSubmitMessage("Please fill in all fields");
      return;
    }

    if (endDate < startDate) {
      setSubmitMessage("End date must be after start date");
      return;
    }

    try {
      const res = await fetch("http://localhost:9090/seller/addSale", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heading,
          description,
          imageUrl,
          startDate,
          endDate,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setSubmitMessage(data.message || "Failed to create sale");
        return;
      }

      setSubmitMessage(data.message || "Sale created successfully");

      // reset
      setHeading("");
      setDescription("");
      setImageUrl("");
      setStartDate("");
      setEndDate("");
      setImageMessage("");
    } catch (err) {
      console.error(err);
      setSubmitMessage("Server error");
    }
  };

  /* ✅ JSX MUST be here (outside functions) */
  return (
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center gap-2">
            <Tag className="h-6 w-6 text-[#3674B5]" />
            <h2 className="text-xl font-semibold text-[#3674B5]">
              Create Sale
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sale Info */}
            <Section title="Sale Details" description="Information visible to customers">
              <Input
                label="Heading"
                placeholder="Enter sale heading"
                value={heading}
                onChange={(e: any) => setHeading(e.target.value)}
              />

              <Textarea
                label="Description"
                placeholder="Describe the sale"
                value={description}
                onChange={(e: any) => setDescription(e.target.value)}
              />
            </Section>

            {/* Image */}
            <Section title="Sale Image" description="Displayed in banners and promotions">
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
                <Upload className="h-4 w-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {imageMessage && (
                <p className="text-xs text-gray-500 mt-2">{imageMessage}</p>
              )}

              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="mt-4 w-full h-48 object-cover rounded-lg border"
                />
              )}
            </Section>

            {/* Dates */}
            <Section title="Schedule" description="Sale active duration">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="date"
                  label="Start Date"
                  value={startDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e: any) => setStartDate(e.target.value)}
                />

                <Input
                  type="date"
                  label="End Date"
                  value={endDate}
                  min={startDate || new Date().toISOString().split("T")[0]}
                  onChange={(e: any) => setEndDate(e.target.value)}
                />
              </div>
            </Section>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={uploading}
                className={`px-8 py-3 rounded-xl text-white font-medium transition ${uploading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#3674B5] hover:bg-[#578FCA]"
                  }`}
              >
                {uploading ? "Uploading..." : "Create Sale"}
              </button>
            </div>
          </form>

          {submitMessage && (
            <div className="text-sm text-gray-700">{submitMessage}</div>
          )}
        </div>
      );
    };

    /* ================= Reusable ================= */

    const Section = ({
      title,
      description,
      children,
    }: {
      title: string;
      description?: string;
      children: React.ReactNode;
    }) => (
      <div className="border rounded-xl p-6 space-y-4 bg-white">
        <div>
          <h3 className="text-sm font-semibold text-[#3674B5]">{title}</h3>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
        {children}
      </div>
    );

    const Input = ({
      label,
      ...props
    }: {
      label: string;
      [key: string]: any;
    }) => (
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium">{label}</label>
        <input
          {...props}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3674B5]"
        />
      </div>
    );

    const Textarea = ({
      label,
      ...props
    }: {
      label: string;
      [key: string]: any;
    }) => (
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium">{label}</label>
        <textarea
          {...props}
          rows={4}
          className="border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-[#3674B5]"
        />
      </div>
    );

    export default SaleForm;
