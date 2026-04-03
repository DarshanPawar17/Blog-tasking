import React, { useState } from "react";
import axios from "axios";

const CreatePost = () => {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setMessage("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("caption", caption);

    try {
      const res = await axios.post(
        "http://localhost:3000/create-post",
        formData,
      );
      setMessage(res.data.message || "Post created successfully");
      setCaption("");
      setImage(null);
      e.target.reset();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <section className="create-post-section">
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] ?? null)}
          required
        />
        <input
          type="text"
          name="caption"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
      {message ? <p>{message}</p> : null}
    </section>
  );
};

export default CreatePost;
