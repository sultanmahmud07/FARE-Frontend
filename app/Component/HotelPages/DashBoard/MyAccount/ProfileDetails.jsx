"use client"
import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from 'axios';
import { BASEURL } from "@/Constant";

const ProfileDetails = () => {
    const [userId, setUserId] = useState(
        () => {
            if (typeof window !== 'undefined') {
                const userIdFromLocalStorage = localStorage.getItem('user_id');
                return userIdFromLocalStorage
            }
        }
    );
    const [userData, setUserData] = useState([]);
    const initialProfileData = {
        name: 'Arafat chowdhury',
        gender: 'Male',
        age: 24,
        phone: '01770277616',
        email: 'arafatchowdhury698@gmail.com',
        present_address: 'banani, dhaka',
        permanent_address: 'banani, dhaka',
        marital_status: 'Single',
        nid: '123456789',
        religion: 'islam'
    };

    const [isEditMode, setIsEditMode] = useState(false);
    const [profileData, setProfileData] = useState(initialProfileData);

    const handleEditClick = () => {
        setIsEditMode(true);
    };

    const handleSaveClick = () => {
        // Handle saving changes (e.g., send API request)
        setIsEditMode(false);
    };

    const handleInputChange = (field, value) => {
        setProfileData((prevProfileData) => ({
            ...prevProfileData,
            [field]: value
        }));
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
     UserProfileData()
    }, [userId]);
    // console.log(profileData)
    return (
        <div className="bg-white md:p-5 mt-5">
            <div className='flex items-center justify-between'>
                <h2 className='common-title-css p-5 md:p-0 text-center md:text-start'>Profile Details</h2>
                <div className='flex items-center cursor-pointer'>
                    {isEditMode ? (
                        <button onClick={handleSaveClick}>Save</button>
                    ) : (
                        <div className='flex items-center'>
                            <span className='me-2'><FaRegEdit /></span>
                            <button onClick={handleEditClick}>Edit</button>
                        </div>
                    )}
                </div>
            </div>
            <div className='bg-white shadow'>
                <div className='mt-5 p-5'>
                    {Object.keys(userData)?.map((field) => (
                        <div key={field} className='flex items-center form-border'>
                            <p className='capitalize w-60'>{field}</p>
                            {isEditMode ? (
                                <input
                                    type="text"
                                    value={userData[field]}
                                    onChange={(e) => handleInputChange(field, e.target.value)}
                                />
                            ) : (
                                <p>{userData[field]}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProfileDetails;
