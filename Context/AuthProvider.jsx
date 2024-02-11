"use client"
import React, { createContext, useState } from "react";

export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [selectedRoom, setSelectedRoom] = useState([]);
  const [searchClicked, setSearchClicked] = useState(false);
  const handleRemoveRoom = (room) => {
    setSelectedRoom((prevSelectedRooms) =>
        prevSelectedRooms.filter((selectedRoom) => selectedRoom._id !== room._id)
    );
};
  // Auth provider all information share>>>>>>
  const authInfo = {
    selectedRoom,
    setSelectedRoom,
    searchClicked,
    setSearchClicked,
    handleRemoveRoom,
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};
export default AuthProvider;
