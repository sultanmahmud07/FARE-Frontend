"use client"
import React, {useState} from 'react';
import axios from "axios";
import {BASEURL} from "@/Constant";
import ProfileShow from "@/app/Component/HotelPages/DashBoard/MyAccount/ProfileShow";

const ProfileEdit = ({userData}) => {
    const [formData, setFormData] = useState({
        name: userData?.name || '',
        gender: userData?.gender || 'male',
        age: userData?.age || '',
        phone: userData?.phone || '',
        present_address: userData?.present_address || '',
        permanent_address: userData?.permanent_address || '',
        marital_status: userData?.marital_status || 'single',
        nid: userData?.nid || '',
        religion: userData?.religion || 'muslim',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { email, ...postData } = formData;
        try {
            const response = await axios.patch(`${BASEURL}/user/${userData._id}`, postData, {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: localStorage.getItem("token")
                }
            });
            console.log(response);
            setIsSubmitted(true);
            setSuccessMessage("Profile updated successfully.");
            setShowProfile(true); // Show profile after successful update
            window.location.reload();
        } catch (error) {
            console.error('Error fetching data:', error);
            setSuccessMessage("Failed to update profile.");
        }
    };
    return (
        <div className='relative'>
            <div className='success-msg-show'>
                {isSubmitted && (
                    <div className="text-green-500">{successMessage}</div>
                )}
            </div>
            {!showProfile && (
                <div>
                    <div className='text-end mt-2 form-save'>
                        <button type="button" className='pass-change-save' onClick={handleSubmit}>Update</button>
                    </div>
                    <form onSubmit={handleSubmit}>
                <div className='my-account'>
                    <input type="text" name="name" className="grow w-full capitalize" value={formData.name}
                           onChange={handleChange}/>
                </div>
                <div className='my-account flex items-center'>
                    <label className='me-5 flex items-center cursor-pointer'>
                        <span className='me-2'>Male</span>
                        <input type="radio" name="gender" value="male" checked={formData.gender === 'male'}
                               onChange={handleChange}/>
                    </label>
                    <label className='flex items-center cursor-pointer'>
                        <span className='me-2'>Female</span>
                        <input type="radio" name="gender" value="female" checked={formData.gender === 'female'}
                               onChange={handleChange}/>
                    </label>
                </div>
                <div className='my-account'>
                    <input type="number" name="age" className="grow w-full capitalize" value={formData.age}
                           onChange={handleChange}/>
                </div>
                <div className='my-account'>
                    <input type="number" name="phone" className="grow w-full capitalize" value={formData.phone}
                           onChange={handleChange}/>
                </div>
                <div className='my-account'>
                    <input type="email" name="email" className="grow w-full" value={userData.email}/>
                </div>
                <div className='my-account'>
                    <input type="text" name="present_address" className="grow w-full capitalize"
                           value={formData.present_address} onChange={handleChange}/>
                </div>
                <div className='my-account'>
                    <input type="text" name="permanent_address" className="grow w-full capitalize"
                           value={formData.permanent_address} onChange={handleChange}/>
                </div>
                <div className='my-account'>
                    <select name="marital_status" value={formData.marital_status} onChange={handleChange}>
                        <option value="single">Single</option>
                        <option value="married">Married</option>
                        <option value="divorced">Divorced</option>
                    </select>
                </div>
                <div className='my-account'>
                    <input type="number" name="nid" className="grow w-full capitalize" value={formData.nid}
                           onChange={handleChange}/>
                </div>
                <div className='my-account'>
                    <select name="religion" value={formData.religion} onChange={handleChange}>
                        <option value="muslim">Muslim</option>
                        <option value="christian">Christian</option>
                        <option value="hindu">Hindu</option>
                        <option value="buddhist">Buddhist</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                    </form>
                </div>
            )}
            {showProfile && <ProfileShow></ProfileShow>}
        </div>
    );
};

export default ProfileEdit;
