import React, { useState } from "react";
import { FaImage } from "react-icons/fa";

const CreatePost = ({ posts, setPosts, setCurrentView, currentUser }) => {
  const [newPost, setNewPost] = useState({ content: "", image: null });

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!currentUser) return alert("Please log in to create post");

    const post = {
      id: posts.length + 1,
      user: currentUser,
      content: newPost.content,
      image: newPost.image,
      timestamp: "Just now",
      likes: 0,
      comments: []
    };
    setPosts([post, ...posts]);
    setNewPost({ content: "", image: null });
    setCurrentView("home");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h2 className="text-xl font-semibold mb-4">Create New Post</h2>
      <form onSubmit={handleCreatePost}>
        <textarea value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} className="w-full p-3 border rounded-lg mb-4" placeholder="What's on your mind?" rows="4" />
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <FaImage className="text-gray-600" />
            <span>Add Image</span>
            <input type="file" className="hidden" onChange={(e) => setNewPost({ ...newPost, image: URL.createObjectURL(e.target.files[0]) })} accept="image/*"/>
          </label>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Post</button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
