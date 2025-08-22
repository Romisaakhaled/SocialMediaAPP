import React, { useState } from "react";
import UserAvatar from "../Shared/UserAvatar";

const UserProfile = ({ currentUser, setCurrentUser }) => {
  const [newPostContent, setNewPostContent] = useState("");

  // إضافة بوست جديد
  const handleAddPost = () => {
    if (!newPostContent.trim()) return;
    const post = {
      id: Date.now(),
      user: currentUser,
      content: newPostContent,
      image: null,
      timestamp: "Just now",
      likes: 0,
      comments: []
    };
    setCurrentUser(prev => ({ ...prev, posts: [post, ...prev.posts] }));
    setNewPostContent("");
  };

  // حذف بوست
  const handleDeletePost = (postId) => {
    setCurrentUser(prev => ({
      ...prev,
      posts: prev.posts.filter(p => p.id !== postId)
    }));
  };

  // تعديل بوست
  const handleEditPost = (postId) => {
    const post = currentUser.posts.find(p => p.id === postId);
    const editedContent = prompt("Edit your post:", post.content);
    if (editedContent !== null) {
      setCurrentUser(prev => ({
        ...prev,
        posts: prev.posts.map(p =>
          p.id === postId ? { ...p, content: editedContent } : p
        )
      }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* معلومات المستخدم */}
      <div className="flex items-center mb-6 space-x-4">
        <UserAvatar avatar={currentUser.avatar} />
        <h2 className="text-xl font-semibold">{currentUser.name}</h2>
      </div>

      {/* فورم إضافة بوست جديد */}
      <div className="mb-6">
        <textarea
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full p-2 border rounded mb-2"
          rows={4}
        />
        <button
          onClick={handleAddPost}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Post
        </button>
      </div>

      {/* قائمة البوستات */}
      {currentUser.posts.length === 0 ? (
        <p className="text-gray-500">No posts yet.</p>
      ) : (
        currentUser.posts.map(post => (
          <div key={post.id} className="bg-white p-4 mb-4 rounded shadow">
            <p className="mb-2">{post.content}</p>
            {post.image && (
              <img src={post.image} alt="Post" className="w-full mb-2 rounded" />
            )}
            <div className="flex space-x-4 mb-2">
              <button
                onClick={() => handleEditPost(post.id)}
                className="text-blue-500 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeletePost(post.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
            <div className="text-gray-500 text-sm">
              Likes: {post.likes} | Comments: {post.comments.length}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UserProfile;
