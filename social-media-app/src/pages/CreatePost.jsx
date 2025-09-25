import React, { useState } from "react";
import api from "../api/api";

export default function CreatePost() {
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file to upload!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Send request to public endpoint without Authorization header
      const response = await api.post("/posts", formData, {
        // Remove Authorization here to avoid 403 if token is invalid
        headers: {
          // Let Axios set Content-Type automatically
        },
      });

      alert("Post uploaded successfully!");
      console.log("Response:", response.data);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed: " + err.message);
    }
  };

  return (
    <div>
      <h2>Create Post</h2>
      <form onSubmit={handleUpload}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}
