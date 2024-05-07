import React, { useContext, useEffect, useRef, useState } from 'react';
import { LiaEditSolid } from 'react-icons/lia';
import Image from 'next/image';
import profileImage from '@@/assets/client-dashboard-profile-image/1.jpg';
import adminProfileImg from '@@/assets/profile/admin-profile-img.jpg';
import { LuLayoutDashboard } from 'react-icons/lu';
import { IoBookOutline } from 'react-icons/io5';
import { GrTransaction } from 'react-icons/gr';
import { FaRegCircleUser } from 'react-icons/fa6';
import { MdOutlineReviews } from 'react-icons/md';
import { HiOutlineLogout } from 'react-icons/hi';
import NavLink from '@/app/Component/Shared/Navbar/NavLink';
import axios from "axios";
import { BASEURL } from '@/Constant';
import toast from "react-hot-toast";
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation'
import { getAuth, signOut } from "firebase/auth";
import auth from "@/firebase.config";
import { AuthContext } from '@/Context/AuthProvider';

const ClientNavBar = () => {
    const {  userData, UserProfileData } = useContext(AuthContext)
    const fileInputRef = useRef(null);
    const [profileImageFile, setProfileImageFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const formData = new FormData(); // Initialize FormData object

    const handleUploadProfile = () => {
        // Trigger click on file input
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setProfileImageFile(file);
    };

    const handleSaveProfile = async () => {
        setIsLoading(true);
        if (profileImageFile) {
            formData.append('images', profileImageFile); // Append the image file to formData
        } else {
            console.log("image not found");
        }
        // console.log(formData)
        try {
            const response = await axios.patch(`${BASEURL}/user/${localStorage.getItem("user_id")}`, formData, {
                headers: {
                    Accept: 'application/json',
                    Authorization: localStorage.getItem("token")
                }
            });

            console.log(response);
            toast.success(response?.data?.message);
            setProfileImageFile(null)
            setIsLoading(false);
            UserProfileData();
            window.location.reload();
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error(error?.response?.data?.message);
            setIsLoading(false);
            setProfileImageFile(null)
        }
    };

    useEffect(() => {
        if (profileImageFile) {
            handleSaveProfile(); // Call handleSaveProfile when profileImageFile changes
        }
    }, [profileImageFile]);

    const handleSignOut = () => {
        localStorage.removeItem("user_id");
        localStorage.removeItem("user_name");
        localStorage.removeItem("token");
        localStorage.removeItem("pre_route");
        Cookies.remove('token');
        signOut(auth).then(() => {
        }).catch((error) => {
            console.log(error)
        });
        router.push("/login");
        window.location.reload()
    };
console.log("profile:", userData?.image)
    return (
        <div className="client-nav-bar-main">
            <div className="client-nav-bar-main-inner flex items-center">
                <div className="client-nav-bar-main-profile me-2">
                    <Image
                        // src={profileImageFile ? URL.createObjectURL(profileImageFile) : adminProfileImg}
                        src={userData?.image ? userData?.image : adminProfileImg}
                        width={100}
                        height={100}
                        alt="Profile image"
                        className="client-nav-bar-profile-image rounded-full"
                    />
                </div>
                {
                    isLoading ?
                        <span className="loading loading-spinner text-success ml-4 mt-2"></span>
                        :
                        <div
                            id="upload_profile"
                            className="client-nav-bar-main-profile-edit flex items-center"
                            onClick={handleUploadProfile}
                            style={{ cursor: 'pointer' }}
                        >
                            <span className="me-2">
                                <LiaEditSolid />
                            </span>
                            <span>Edit</span>
                        </div>
                }
                {/* Hidden file input */}
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />
            </div>
            <div className="client-nav-bar-main-inner-menu">
                <ul tabIndex={0} className="dropdown-content mt-3 rounded shadow-md bg-white w-full py-5">
                    <li>
                        <NavLink
                            href="/dashboard"
                            activeClassName="nav_active bg-secondary"
                            exact={"/dashboard" === "/dashboard"}
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3"
                        >
                            <span className="text-base">
                                <LuLayoutDashboard />
                            </span>
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            href="/dashboard/booking"
                            activeClassName="nav_active bg-secondary"
                            exact={"/dashboard/booking" === "/dashboard"}
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3"
                        >
                            <span className="text-base">
                                <IoBookOutline />
                            </span>
                            Booking
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            href="/dashboard/transaction"
                            activeClassName="nav_active bg-secondary"
                            exact={"/dashboard/transaction" === "/dashboard"}
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3"
                        >
                            <span className="text-base">
                                <GrTransaction />
                            </span>
                            Transaction
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            href="/dashboard/profile"
                            activeClassName="nav_active bg-secondary"
                            exact={"/dashboard/profile" === "/dashboard"}
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3"
                        >
                            <span className="text-base">
                                <FaRegCircleUser />
                            </span>
                            My Account
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            href="/dashboard/review"
                            activeClassName="nav_active bg-secondary"
                            exact={"/dashboard/review" === "/dashboard"}
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3"
                        >
                            <span className="text-base">
                                <MdOutlineReviews />
                            </span>
                            Reviews
                        </NavLink>
                    </li>
                    <li onClick={handleSignOut}>
                        <button
                            type="button"
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 w-full"
                        >
                            <span className="text-base">
                                <HiOutlineLogout />
                            </span>
                            Logout
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default ClientNavBar;
