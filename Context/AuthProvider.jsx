"use client"
import { BASEURL } from "@/Constant";
import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(
    () => {
        if (typeof window !== 'undefined') {
            const userIdFromLocalStorage = localStorage.getItem('user_id');
            return userIdFromLocalStorage
        }
    }
);
  const [selectedRoom, setSelectedRoom] = useState([]);
  const [searchClicked, setSearchClicked] = useState(false);
  const [userData, setUserData] = useState([]);
  const [newRoomPrices, setNewRoomPrices] = useState(null)
  const [docForCoupon, setDocForCoupon] = useState(null);
   const [selectedCoupon, setSelectedCoupon] = useState(null);
  const handleRemoveRoom = (room) => {
    setSelectedRoom((prevSelectedRooms) =>
        prevSelectedRooms.filter((selectedRoom) => selectedRoom._id !== room._id)
    );
};
  // User profile data load here =======================
  const UserProfileData = async () => {
    try {
      const response = await axios.get(`${BASEURL}/user/${userId}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem("token")
          }
        }
      );
      // console.log(response)
      setUserData(response?.data?.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  useEffect(() => {
   if(userId){
    UserProfileData()
   }
  }, [userId]);
  // console.log(userData)


  // Auth provider all information share>>>>>>
  const authInfo = {
    userData,
    setUserData,
    UserProfileData,
    selectedRoom,
    setSelectedRoom,
    docForCoupon,
    setDocForCoupon,
    selectedCoupon, 
    setSelectedCoupon,
    searchClicked,
    setSearchClicked,
    handleRemoveRoom, newRoomPrices, setNewRoomPrices
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};
export default AuthProvider;
