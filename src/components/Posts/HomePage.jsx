import React from "react";
import PostCard from "./PostCard";

const HomePage = ({ posts, setPosts, currentUser }) => {
  return (
    <div className="space-y-6">
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          setPosts={setPosts}
          currentUser={currentUser}
        />
      ))}
    </div>
  );
};

export default HomePage;
