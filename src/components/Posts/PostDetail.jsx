import React, { useState } from "react";

const PostDetail = ({ post, setCurrentView, setPosts }) => {
  const [commentText, setCommentText] = useState("");

  const handleAddComment = () => {
    if (!commentText) return;
    const newComment = {
      id: Date.now(),
      user: "You", 
      content: commentText
    };
    setPosts(prev => prev.map(p => p.id === post.id ? { ...p, comments: [...p.comments, newComment] } : p));
    setCommentText("");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <button onClick={() => setCurrentView("home")} className="text-blue-500 mb-4 hover:underline">← Back to Feed</button>

      <p className="font-semibold">{post.user.name}</p>
      <p className="text-gray-500 text-sm">{post.timestamp}</p>
      <p className="my-4">{post.content}</p>
      {post.image && <img src={post.image} alt="Post content" className="w-full h-64 object-cover rounded-lg mb-4"/>}

      <div className="border-t pt-4 mt-4">
        <h3 className="font-semibold mb-4">Comments</h3>
        {post.comments.map(comment => (
          <div key={comment.id} className="mb-3">
            <p className="font-semibold">{comment.user}</p>
            <p className="text-gray-600">{comment.content}</p>
          </div>
        ))}
        <div className="flex mt-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 p-2 border rounded-l"
          />
          <button onClick={handleAddComment} className="bg-blue-500 text-white px-3 rounded-r hover:bg-blue-600">Post</button>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
