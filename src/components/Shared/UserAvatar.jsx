import React from "react";
import maleAvatar from "../../assets/male.jpg";   
import femaleAvatar from "../../assets/female.jpg"; 
const UserAvatar = ({ avatar, name }) => {
  
  const displayAvatar = avatar || (name === "Mohamed" ? maleAvatar : femaleAvatar);

  return (
    <img
      src={displayAvatar}
      alt="User Avatar"
      className="w-12 h-12 rounded-full object-cover border border-gray-300"
    />
  );
};

export default UserAvatar;
