"use client"
import React, { useState } from 'react';
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { BASEURL } from "@/Constant";

const PasswordChange = () => {
    const [oldPassword, setOldPassword] = useState('password');
    const [newPassword, setNewPassword] = useState('password');
    const [formData, setFormData] = useState({
        oldPassword: '',
        newPassword: ''
    });

    const togglePasswordVisibility = (field) => {
        switch (field) {
            case 'current':
                setOldPassword(oldPassword === 'password' ? 'text' : 'password');
                break;
            case 'new':
                setNewPassword(newPassword === 'password' ? 'text' : 'password');
                break;
            default:
                break;
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userId = localStorage.getItem('user_id');
            if (!userId) {
                return;
            }

            const requestData = {
                ...formData,
                userId

            };

            const response = await fetch(`${BASEURL}/auth/change-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestData)
            });
            // const data = await response.json();
            // console.log(data); // Handle response from the API as needed
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className="bg-white md:p-5 mt-5">
            <form onSubmit={handleSubmit}>
                <div className='flex items-center justify-between  mb-5'>
                    <h2 className='common-title-css p-5 md:p-0 text-center md:text-start uppercase'>Password change</h2>
                    <button type="submit" className='pass-change-save'>Save</button>
                </div>
                <div className='bg-white shadow p-10'>
                    <div className='mb-3 md:flex items-center'>
                        <label htmlFor="currentPassword" className='capitalize md:w-1/5 block'>Current password</label>
                        <div className='relative md:w-5/12'>
                            <input
                            required
                                type={oldPassword}
                                id='oldPassword'
                                placeholder="Type here"
                                className="input input-bordered input-md w-full shadow"
                                value={formData.oldPassword}
                                onChange={handleChange}
                            />
                            <span onClick={() => togglePasswordVisibility('current')} className='cursor-pointer pass-change-icon'>
                                {oldPassword === 'password' ? <FaEyeSlash/> : <FaRegEye/>}
                            </span>
                        </div>
                    </div>
                    <div className='mb-3 md:flex items-center'>
                        <label htmlFor="newPassword" className='capitalize md:w-1/5 block'>New password</label>
                        <div className='relative md:w-5/12'>
                            <input
                                type={newPassword}
                                required
                                id='newPassword'
                                placeholder="Type here"
                                className="input input-bordered input-md w-full shadow"
                                value={formData.newPassword}
                                onChange={handleChange}
                            />
                            <span onClick={() => togglePasswordVisibility('new')} className='cursor-pointer pass-change-icon'>
                                {newPassword === 'password' ? <FaEyeSlash/> : <FaRegEye/>}
                            </span>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default PasswordChange;
