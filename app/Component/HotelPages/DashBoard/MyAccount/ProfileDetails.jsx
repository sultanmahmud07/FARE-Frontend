"use client"
import {FaRegEdit} from "react-icons/fa";
import {useEffect, useState} from "react";
import axios from 'axios';
import {BASEURL} from "@/Constant";
import ProfileShow from "@/app/Component/HotelPages/DashBoard/MyAccount/ProfileShow";
import ProfileEdit from "@/app/Component/HotelPages/DashBoard/MyAccount/ProfileEdit";
import Spinner from "@/app/Component/Shared/Spinner";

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
    const [isEditMode, setIsEditMode] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    // User profile data load here =======================
    const UserProfileData = async () => {
        setIsLoading(true)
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
            setUserData(response?.data?.data);
            setIsLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error);
            setIsLoading(false)
        }
    };

    useEffect(() => {
        UserProfileData()
    }, [userId]);
    // console.log(userData)
    if(isLoading){
        return<Spinner></Spinner>
    }
    return (
        <div className="bg-white md:p-5 mt-5">
            <div className='flex items-center justify-between'>
                <h2 className='common-title-css p-5 md:p-0 text-center md:text-start'>Profile Details</h2>
                <div className='flex items-center cursor-pointer'>
                    {
                        !isEditMode &&
                        <div className='flex items-center'>
                        <span className='me-2'><FaRegEdit/></span>
                        <button onClick={() => setIsEditMode(true)}>Edit</button>
                        </div>
                    }
                </div>
            </div>
            <div className='bg-white shadow'>
                <div className='mt-5 p-5 grid grid-cols-3 items-center gap-5'>
                    <div className='col-span-1'>
                        <div className='my-account'><label className="input input-bordered">Name</label></div>
                        <div className='my-account'><label className="input input-bordered">gender</label></div>
                        <div className='my-account'><label className="input input-bordered">age</label></div>
                        <div className='my-account'><label className="input input-bordered">phone</label></div>
                        <div className='my-account'><label className="input input-bordered">email</label></div>
                        <div className='my-account'><label className="input input-bordered">present address</label>
                        </div>
                        <div className='my-account'><label className="input input-bordered">permanent address</label>
                        </div>
                        <div className='my-account'><label className="input input-bordered">marital status</label></div>
                        <div className='my-account'><label className="input input-bordered">nid</label></div>
                        <div className='my-account'><label className="input input-bordered">religion</label></div>
                    </div>
                    <div className='col-span-2'>
                        {isEditMode ? (
                            <ProfileEdit userData={userData}/> // Render edit mode if true
                        ) : (
                            <ProfileShow userData={userData}/> // Render show mode if false
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProfileDetails;
