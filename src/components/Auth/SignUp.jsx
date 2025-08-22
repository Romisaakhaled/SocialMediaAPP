import React, { useState } from "react";
import defaultAvatar from "../../assets/female.jpg"; 

const SignUp = ({ users, setUsers, setCurrentUser, setCurrentView }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSignUp = (e) => {
    e.preventDefault();

    
    if (users.some(u => u.email.toLowerCase() === form.email.toLowerCase())) {
      return alert("Email already exists");
    }

   
    const newUser = {
      id: users.length + 1,
      ...form,
      avatar: defaultAvatar, 
      bio: "",
      posts: [] 
    };

    
    setUsers([...users, newUser]);

   
    setCurrentUser(newUser);

   
    setCurrentView("home");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>
      <form onSubmit={handleSignUp} className="space-y-4">
        <input 
          type="text" 
          placeholder="Name" 
          value={form.name} 
          onChange={e => setForm({ ...form, name: e.target.value })} 
          className="w-full p-2 border rounded"
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={form.email} 
          onChange={e => setForm({ ...form, email: e.target.value })} 
          className="w-full p-2 border rounded"
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={form.password} 
          onChange={e => setForm({ ...form, password: e.target.value })} 
          className="w-full p-2 border rounded"
        />
        <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUp;
