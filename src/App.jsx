import React, { useState, useEffect } from "react";
import HomePage from "./components/Posts/HomePage";
import CreatePost from "./components/Posts/CreatePost";
import UserProfile from "./components/User/UserProfile";
import Login from "./components/Auth/Login";
import SignUp from "./components/Auth/SignUp";
import { FaUser } from "react-icons/fa";
import samplePosts from "./components/data/samplePosts.json";

const App = () => {
  const [posts, setPosts] = useState(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts"));
    return savedPosts || samplePosts; 
  });
  const [users, setUsers] = useState(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users"));
    return savedUsers || [];
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    return savedUser || null;
  });
  const [currentView, setCurrentView] = useState("home");
  const [selectedUser, setSelectedUser] = useState(null);

  
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-500">Social Media App</h1>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <button onClick={() => setCurrentView("home")} className="text-gray-600 hover:text-blue-500">Home</button>
                <button onClick={() => setCurrentView("create-post")} className="text-gray-600 hover:text-blue-500">Create Post</button>
                <button onClick={() => setCurrentUser(null)} className="text-red-500 hover:underline">Logout</button>
                <button 
                  onClick={() => { setSelectedUser(currentUser); setCurrentView("profile"); }}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                >
                  <FaUser className="text-gray-600" />
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setCurrentView("login")} className="text-gray-600 hover:text-blue-500">Login</button>
                <button onClick={() => setCurrentView("signup")} className="text-gray-600 hover:text-blue-500">Sign Up</button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!currentUser && currentView === "login" && 
          <Login users={users} setCurrentUser={setCurrentUser} setCurrentView={setCurrentView} />}

        {!currentUser && currentView === "signup" && 
          <SignUp users={users} setUsers={setUsers} setCurrentUser={setCurrentUser} setCurrentView={setCurrentView} />}

        {currentUser && currentView === "home" && 
          <HomePage 
            posts={posts} 
            setPosts={setPosts} 
            currentUser={currentUser} 
            setCurrentView={setCurrentView}
            setSelectedUser={setSelectedUser}
          />}

        {currentUser && currentView === "create-post" && 
          <CreatePost 
            posts={posts} 
            setPosts={setPosts} 
            setCurrentView={setCurrentView} 
            currentUser={currentUser} 
          />}

        {currentView === "profile" && selectedUser && 
          <UserProfile 
            posts={posts.filter(p => p.user.id === selectedUser.id)} 
            setPosts={setPosts} 
            user={selectedUser} 
            currentUser={currentUser} 
            setCurrentUser={setCurrentUser}
          />}
      </main>
    </div>
  );
};

export default App;
