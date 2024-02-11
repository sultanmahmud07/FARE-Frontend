"use client"
import React, {useState} from 'react';
import {FaEyeSlash, FaRegEye} from "react-icons/fa";

const PasswordChange = () => {
    const [currentPassType, setCurrentPassType] = useState('password');
    const [newPassType, setNewPassType] = useState('password');
    const [confirmPassType, setConfirmPassType] = useState('password');

    const togglePasswordVisibility = (field) => {
        switch (field) {
            case 'current':
                setCurrentPassType(currentPassType === 'password' ? 'text' : 'password');
                break;
            case 'new':
                setNewPassType(newPassType === 'password' ? 'text' : 'password');
                break;
            case 'confirm':
                setConfirmPassType(confirmPassType === 'password' ? 'text' : 'password');
                break;
            default:
                break;
        }
    };

    return (
        <div className="bg-white md:p-5 mt-5">
            <form>
                <div className='flex items-center justify-between  mb-5'>
                    <h2 className='common-title-css p-5 md:p-0 text-center md:text-start uppercase'>settings</h2>
                    <button type="submit" className='pass-change-save'>Save</button>
                </div>
                <div className='bg-white shadow p-10'>

                    <div className='mb-3 md:flex items-center'>
                        <label htmlFor="current_pass" className='capitalize md:w-1/5 block'>Current password</label>
                        <div className='relative md:w-5/12'>
                            <input
                                type={currentPassType}
                                id='current_pass'
                                placeholder="Type here"
                                className="input input-bordered input-md w-full shadow"
                            />
                            <span onClick={() => togglePasswordVisibility('current')}
                                  className='cursor-pointer pass-change-icon'>{currentPassType === 'password' ?
                                <FaEyeSlash/> : <FaRegEye/>}</span>
                        </div>
                    </div>
                    <div className='mb-3 md:flex items-center'>
                        <label htmlFor="new_pass" className='capitalize md:w-1/5 block'>new password</label>
                        <div className='relative md:w-5/12'>
                            <input
                                type={newPassType}
                                id='new_pass'
                                placeholder="Type here"
                                className="input input-bordered input-md w-full shadow"
                            />
                            <span onClick={() => togglePasswordVisibility('new')}
                                  className='cursor-pointer pass-change-icon'>{newPassType === 'password' ?
                                <FaEyeSlash/> : <FaRegEye/>}</span>
                        </div>
                    </div>
                    <div className='mb-3 md:flex items-center'>
                        <label htmlFor="confirm_pass" className='capitalize md:w-1/5 block'>confirm password</label>
                        <div className='relative md:w-5/12'>
                            <input
                                type={confirmPassType}
                                id='confirm_pass'
                                placeholder="Type here"
                                className="input input-bordered input-md w-full shadow"
                            />
                            <span onClick={() => togglePasswordVisibility('confirm')}
                                  className='cursor-pointer pass-change-icon'>{confirmPassType === 'password' ?
                                <FaEyeSlash/> : <FaRegEye/>}</span>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default PasswordChange;
