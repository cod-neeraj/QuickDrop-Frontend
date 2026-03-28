import React, { useState } from "react";
import axios from "axios";

const CLOUD_NAME = "djmsaiprs"; 
const UPLOAD_PRESET = "quickdrop"; 

const ImageUpload = () => {
  const [images, setImages] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages([...images, ...Array.from(e.target.files)]);
    }
  };

  const uploadImages = async () => {
    const urls: string[] = [];

    for (const image of images) {
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", UPLOAD_PRESET);

      try {
        const res = await axios.post(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          formData
        );
        urls.push(res.data.secure_url); // Cloudinary returns hosted image URL
      } catch (err) {
        console.error("Upload failed:", err);
      }
    }

    setImageUrls(urls);
    console.log("Uploaded URLs:", urls);
    // 👉 send these URLs to your backend inside ProductDTO
  };

  return (
    <div>
      <input type="file" multiple accept="image/*" onChange={handleFileChange} />
      <button onClick={uploadImages}>Upload Images</button>

      <div className="preview">
        {imageUrls.map((url, idx) => (
          <img key={idx} src={url} alt="preview" width={100} />
        ))}
      </div>
    </div>
  );
};

export default ImageUpload;
