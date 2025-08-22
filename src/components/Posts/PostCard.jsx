import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import UserAvatar from "../Shared/UserAvatar";

const PostCard = ({ post, setPosts, currentUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(post.content);
  const [newComment, setNewComment] = useState("");

  // Love button
  const handleLove = () => {
    setPosts(prev =>
      prev.map(p =>
        p.id === post.id ? { ...p, likes: p.likes + 1 } : p
      )
    );
  };

  // Add comment
  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setPosts(prev =>
      prev.map(p =>
        p.id === post.id
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: Date.now(), user: currentUser.name, content: newComment }
              ]
            }
          : p
      )
    );
    setNewComment("");
  };

  // Delete post
  const handleDelete = () => {
    setPosts(prev => prev.filter(p => p.id !== post.id));
  };

  // Save edited content
  const handleSave = () => {
    setPosts(prev =>
      prev.map(p => (p.id === post.id ? { ...p, content: newContent } : p))
    );
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      {/* Header: avatar, name, timestamp */}
      <div className="flex items-center mb-4">
        <UserAvatar avatar={post.user.avatar} />
        <div className="ml-3">
          <p className="font-semibold">{post.user.name}</p>
          <p className="text-gray-500 text-sm">{post.timestamp}</p>
        </div>
        {currentUser && post.user.id === currentUser.id && (
          <div className="ml-auto flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:underline text-sm"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-red-500 hover:underline text-sm"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {isEditing ? (
        <div className="mb-4">
          <textarea
            value={newContent}
            onChange={e => setNewContent(e.target.value)}
            className="w-full p-2 border rounded mb-2"
            rows="3"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="mb-2">{post.content}</p>
      )}

      {/* Post image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="w-full max-h-96 object-cover rounded mb-2"
        />
      )}

      {/* Love button & comments */}
      <div className="flex items-center space-x-4 mb-2">
        <button
          onClick={handleLove}
          className="flex items-center space-x-1 text-red-500 hover:underline"
        >
          <FaHeart /> <span>{post.likes}</span>
        </button>
      </div>

      {/* Comments */}
      <div className="space-y-1">
        {post.comments.map(comment => (
          <p key={comment.id} className="text-sm">
            <span className="font-semibold">{comment.user}: </span>
            {comment.content}
          </p>
        ))}
      </div>

      {/* Add comment input */}
      {currentUser && (
        <div className="mt-2 flex space-x-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={handleAddComment}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Post
          </button>
        </div>
      )}
    </div>
  );
};

export default PostCard;
