import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Package, Save, X, Trash2, ImageIcon } from "lucide-react";
import { getCategories, getTypes, getAttributes } from "../../functions/product";

/* ---------------- Types ---------------- */

interface ProductVariantDTO {
  attribute: string;
  price: number;
  quantity: number;
}

interface ProductColorVariantDTO {
  color: string;
  urls: string[];
}

interface ProductDTO {
  name: string;
  description: string;
  type: string;
  brand: string;
  productCategory: string;
  defaultImageUrl?: string;
  productVariantsDTOList: ProductVariantDTO[];
  colors: ProductColorVariantDTO[];
}


const AddProductPage: React.FC = () => {
  const [product, setProduct] = useState<ProductDTO>({
    name: "",
    description: "",
    brand: "",
    productCategory: "",
    type: "",
    productVariantsDTOList: [],
    colors: [],
    defaultImageUrl: "",
  });

  const [categories, setCategories] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [attributes, setAttributes] = useState<Record<string, string[]>>({});
  const [selectedAttribute, setSelectedAttribute] = useState("");

  const [currentColor, setCurrentColor] = useState("");
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [defaultImageFile, setDefaultImageFile] = useState<File | null>(null);

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  /* -------- Fetch Metadata -------- */

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch {
        toast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!product.productCategory) return;

    const fetchTypes = async () => {
      try {
        const data = await getTypes(product.productCategory);
        setTypes(data);
      } catch {
        toast.error("Failed to load types");
      }
    };

    fetchTypes();
  }, [product.productCategory]);

  useEffect(() => {
    if (!product.type) return;

    const fetchAttributes = async () => {
      try {
        const data = await getAttributes(
          product.productCategory,
          product.type
        );
        setAttributes(data);
      } catch {
        toast.error("Failed to load attributes");
      }
    };

    fetchAttributes();
  }, [product.type]);

  /* -------- Basic Input -------- */

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  /* -------- Variant Handling -------- */

  const handleVariantChange = (
    attribute: string,
    field: "price" | "quantity",
    value: number
  ) => {
    setProduct((prev) => {
      const list = [...prev.productVariantsDTOList];
      const index = list.findIndex((v) => v.attribute === attribute);

      if (index >= 0) {
        list[index] = { ...list[index], [field]: value };
      } else {
        list.push({
          attribute,
          price: field === "price" ? value : 0,
          quantity: field === "quantity" ? value : 0,
        });
      }

      return { ...prev, productVariantsDTOList: list };
    });
  };

  /* -------- Cloudinary Upload -------- */

const uploadImages = async (files: File[]) => {
  try {
    const uploadedUrls: string[] = [];

    for (const file of files) {
      // 1. Get presigned URL for ONE file
      const res = await axios.post(
        "http://localhost:9091/image/product-image-upload-url",
        {
          fileName: file.name,
          fileType: file.type,
        }
      );

      // ✅ SAFETY CHECK (important)
      if (!res.data || !res.data.uploadUrl || !res.data.fileKey) {
        throw new Error("Invalid presigned URL response");
      }

      const { uploadUrl, fileKey, fileUrl } = res.data;

      // 2. Upload to S3 using PUT
      await axios.put(uploadUrl, file, {
        headers: {
          "Content-Type": file.type,
        },
      });

      // 3. Construct final URL
      // const fileUrl = `https://quickdrop-images-bucket.s3.ap-south-1.amazonaws.com/${fileKey}`;

      uploadedUrls.push(fileUrl);
    }

    return uploadedUrls;
  } catch (err) {
    console.error("S3 upload error:", err);
    toast.error("Image upload failed");
    throw err;
  }
};
  /* -------- Default Image -------- */

  const uploadDefaultImage = async () => {
    if (!defaultImageFile) {
      toast.error("Please select a default image");
      return;
    }

    try {
      setUploading(true);
      const [url] = await uploadImages([defaultImageFile]);
      setProduct((prev) => ({ ...prev, defaultImageUrl: url }));
      setDefaultImageFile(null);
      toast.success("Default image uploaded");
    } catch {
      toast.error("Failed to upload default image");
    } finally {
      setUploading(false);
    }
  };

  /* -------- Colors -------- */

  const addColorWithImages = async () => {
    if (!currentColor.trim()) {
      toast.error("Color name is required");
      return;
    }

    if (selectedImages.length === 0) {
      toast.error("Select at least one image");
      return;
    }

    try {
      setUploading(true);
      const urls = await uploadImages(selectedImages);

      setProduct((prev) => ({
        ...prev,
        colors: [...prev.colors, { color: currentColor.trim(), urls }],
      }));

      setCurrentColor("");
      setSelectedImages([]);
      toast.success("Color added successfully");
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removeColor = (index: number) => {
    setProduct((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index),
    }));
  };

  const removeSelectedImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  /* -------- Submit -------- */

  const handleSubmit = async () => {
    if (!product.name || !product.productCategory || !product.type) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!product.defaultImageUrl) {
      toast.error("Upload default image");
      return;
    }

    if (product.productVariantsDTOList.length === 0) {
      toast.error("Add at least one variant");
      return;
    }

    try {
      setSubmitting(true);
      console.log("Submitting product:", product);

      const res = await axios.post(
        "http://localhost:9090/seller/add-product",
        product,
        {
          withCredentials: true,
          timeout: 10000,
        }
      );

      if (res.status === 200 || res.status === 201) {
        toast.success("Product saved successfully");

        setProduct({
          name: "",
          description: "",
          brand: "",
          productCategory: "",
          type: "",
          productVariantsDTOList: [],
          colors: [],
          defaultImageUrl: "",
        });

        setSelectedAttribute("");
      }
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        toast.error(
          err.response?.data?.message || "Server error while saving product"
        );
      } else {
        toast.error("Unexpected error occurred");
      }
    } finally {
      setSubmitting(false);
    }
  };

  /* ================= UI ================= */

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      <div className="flex items-center gap-3">
        <Package className="h-6 w-6 text-[#3674B5]" />
        <h2 className="text-2xl font-semibold text-[#3674B5]">in 
          Add New Product
        </h2>
      </div>

      {/* Basic Info */}
      <Section title="Basic Information">
        <Grid>
          <Input name="name" label="Product Name" value={product.name} onChange={handleInputChange} />
          <Input name="brand" label="Brand" value={product.brand} onChange={handleInputChange} />

          <Select name="productCategory" label="Category" value={product.productCategory} onChange={handleInputChange}>
            <option value="">Select Category</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </Select>

          <Select name="type" label="Type" value={product.type} onChange={handleInputChange}>
            <option value="">Select Type</option>
            {types.map((t) => <option key={t}>{t}</option>)}
          </Select>
        </Grid>

        <Textarea name="description" label="Description" value={product.description} onChange={handleInputChange} />
      </Section>

      {/* Default Image */}
      <Section title="Default Image">
        <div className="flex gap-4 items-center">
          <input
            type="file"
            onChange={(e) => setDefaultImageFile(e.target.files?.[0] || null)}
          />
          <button
            onClick={uploadDefaultImage}
            disabled={uploading}
            className="bg-[#3674B5] disabled:opacity-50 text-white px-6 py-2 rounded-lg flex items-center gap-2"
          >
            <ImageIcon size={16} />
            Upload
          </button>
        </div>

        {product.defaultImageUrl && (
          <img
            src={product.defaultImageUrl}
            className="w-32 h-32 mt-4 rounded-lg border object-cover"
          />
        )}
      </Section>

      {/* Variants */}
      {Object.keys(attributes).length > 0 && (
        <Section title="Variants (Price & Quantity)">
          <select
            className="border rounded-lg px-3 py-2 mb-4"
            value={selectedAttribute}
            onChange={(e) => setSelectedAttribute(e.target.value)}
          >
            <option value="">Select Attribute</option>
            {Object.keys(attributes).map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>

          {selectedAttribute &&
            attributes[selectedAttribute].map((val) => (
              <div key={val} className="grid grid-cols-3 gap-4 mb-3">
                <span className="font-medium">{val}</span>
                <input
                  type="number"
                  placeholder="Price"
                  className="border rounded-lg px-3 py-2"
                  onChange={(e) =>
                    handleVariantChange(val, "price", Number(e.target.value))
                  }
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  className="border rounded-lg px-3 py-2"
                  onChange={(e) =>
                    handleVariantChange(val, "quantity", Number(e.target.value))
                  }
                />
              </div>
            ))}
        </Section>
      )}

      {/* Colors */}
      <Section title="Colors & Images">
        <div className="flex gap-3 items-end">
          <Input label="Color" value={currentColor} onChange={(e: any) => setCurrentColor(e.target.value)} />
          <button
            onClick={addColorWithImages}
            disabled={uploading}
            className="bg-[#3674B5] disabled:opacity-50 text-white px-6 py-2 rounded-lg"
          >
            Add Color
          </button>
        </div>

        <input
          type="file"
          multiple
          onChange={(e) =>
            setSelectedImages(Array.from(e.target.files || []))
          }
        />

        <div className="flex gap-3 flex-wrap mt-3">
          {selectedImages.map((img, i) => (
            <div key={i} className="relative">
              <img
                src={URL.createObjectURL(img)}
                className="w-20 h-20 rounded-lg border object-cover"
              />
              <button
                onClick={() => removeSelectedImage(i)}
                className="absolute -top-2 -right-2 bg-red-600 text-white p-1 rounded-full"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        <div className="space-y-3 mt-6">
          {product.colors.map((c, i) => (
            <div key={i} className="flex justify-between items-center border rounded-lg p-3">
              <span className="font-medium">{c.color}</span>
              <button onClick={() => removeColor(i)} className="text-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={submitting || uploading}
          className="bg-[#3674B5] disabled:opacity-50 text-white px-8 py-3 rounded-xl flex gap-2"
        >
          <Save size={18} />
          {submitting ? "Saving..." : "Submit Product"}
        </button>
      </div>
    </div>
  );
};

/* ---------------- Reusable Components ---------------- */

const Section = ({ title, children }: any) => (
  <div className="border rounded-2xl p-6 bg-white shadow-sm space-y-4">
    <h3 className="text-lg font-semibold text-[#3674B5]">{title}</h3>
    {children}
  </div>
);

const Grid = ({ children }: any) => (
  <div className="grid grid-cols-2 gap-6">{children}</div>
);

const Input = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium">{label}</label>
    <input {...props} className="border rounded-lg px-3 py-2" />
  </div>
);

const Select = ({ label, children, ...props }: any) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium">{label}</label>
    <select {...props} className="border rounded-lg px-3 py-2">
      {children}
    </select>
  </div>
);

const Textarea = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium">{label}</label>
    <textarea {...props} className="border rounded-lg px-3 py-2" />
  </div>
);

export default AddProductPage;
