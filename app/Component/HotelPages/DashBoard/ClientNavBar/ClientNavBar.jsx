"use client"
import { LiaEditSolid } from "react-icons/lia";
import Image from 'next/image'
import profileImage from '@@/assets/client-dashboard-profile-image/1.jpg'
import adminProfileImg from "@@/assets/profile/admin-profile-img.jpg"
import { LuLayoutDashboard } from "react-icons/lu";
import { IoBookOutline } from "react-icons/io5";
import { GrTransaction } from "react-icons/gr";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdOutlineReviews } from "react-icons/md";
import { HiOutlineLogout } from "react-icons/hi";
import NavLink from "@/app/Component/Shared/Navbar/NavLink";

const ClientNavBar = () => {
    const handleSignOut = () => {

    }
    return (
        <div className='client-nav-bar-main'>
            <div className="client-nav-bar-main-inner flex items-center">
                <div className='client-nav-bar-main-profile me-2'>
                    <Image
                        src={adminProfileImg}
                        width={500}
                        height={500}
                        alt="Picture of the author"
                        className="client-nav-bar-profile-image"
                    />
                </div>
                <div className='client-nav-bar-main-profile-edit flex items-center'>
                    <span className='me-2'><LiaEditSolid /></span>
                    <span>Edit</span>
                </div>
            </div>
            <div className='client-nav-bar-main-inner-menu '>
                <ul tabIndex={0} className="  dropdown-content mt-3 rounded shadow-md bg-white  w-full py-5">
                    <li>
                        <NavLink
                            href="/dashboard"
                             activeClassName="nav_active bg-secondary"
                            exact={"/dashboard" === "/dashboard"}
                            className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 ">
                            <span className="text-base"><LuLayoutDashboard /></span>Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink href="/dashboard/booking"
                         activeClassName="nav_active bg-secondary"
                         exact={"/dashboard/booking" === "/dashboard"} className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 ">
                            <span className="text-base"><IoBookOutline /></span>Booking
                        </NavLink>
                    </li>
                    <li>
                        <NavLink href="/dashboard/transaction"
                         activeClassName="nav_active bg-secondary"
                         exact={"/dashboard/transaction" === "/dashboard"}
                         className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 ">
                            <span className="text-base"><GrTransaction /></span>Transaction
                        </NavLink>
                    </li>
                    <li>
                        <NavLink href="/dashboard/profile"
                         activeClassName="nav_active bg-secondary"
                         exact={"/dashboard/profile" === "/dashboard"} className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 ">
                            <span className="text-base"><FaRegCircleUser /></span>My Account
                        </NavLink>
                    </li>
                    <li>
                        <NavLink href="/dashboard/review"
                         activeClassName="nav_active bg-secondary"
                         exact={"/dashboard/review" === "/dashboard"} className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 ">
                            <span className="text-base"><MdOutlineReviews /></span>Reviews
                        </NavLink>
                    </li>
                    <li onClick={handleSignOut}><button type="button" className="p-2 px-5 md:px-6 text-sm font-semibold hover:bg-secondary text-[#6E6B7B] hover:text-white flex items-center gap-3 w-full"><span className="text-base"><HiOutlineLogout /></span>Logout </button></li>
                </ul>
            </div>
        </div>
    );
};

export default ClientNavBar;
