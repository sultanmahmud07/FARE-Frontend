"use client";
import Image from "next/image";
import Link from "next/link";
import NavLink from "./NavLink";
import { useRouter } from 'next/navigation'
import { useContext, useEffect, useState } from "react";
import logo from "@@/assets/logo/logo.png";
import { usePathname } from 'next/navigation'
import { MdBed } from "react-icons/md";
import { FaUserShield } from 'react-icons/fa';
import { MdFlight } from "react-icons/md";
import { FaCar } from "react-icons/fa";
import { HiOutlineLogout } from 'react-icons/hi';
import { LuLayoutDashboard } from "react-icons/lu";
import { IoBookOutline } from "react-icons/io5";
import { FaCircleUser } from "react-icons/fa6";
import { GrTransaction } from "react-icons/gr";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdOutlineReviews } from "react-icons/md";
import MobileNavManu from "./MobileNavManu/MobileNavManu";
import adminProfileImg from "@@/assets/profile/admin-profile-img.jpg"
import Cookies from 'js-cookie';
import { BASEURL } from "@/Constant";
import axios from 'axios';
import { AuthContext } from "@/Context/AuthProvider";
import { getAuth, signOut } from "firebase/auth";
import auth from "@/firebase.config";

const Navbar = () => {
  const router = useRouter();
  // const {  userData, UserProfileData } = useContext(AuthContext)
  const [navToggle, setNavToggle] = useState(false);
  const [token, setToken] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRoot, setIsRoot] = useState(true);
  const [userId, setUserId] = useState(
    () => {
      if (typeof window !== 'undefined') {
        const userIdFromLocalStorage = localStorage.getItem('user_id');
        return userIdFromLocalStorage
      }
    }
  );
  const [userData, setUserData] = useState([]);
  const pathname = usePathname()
  const bed = <MdBed />
  const flight = <MdFlight />
  const car = <FaCar />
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
    if (token && userId) {
      UserProfileData();
    }
  }, [token, userId]);



  useEffect(() => {
    const tokenData = localStorage.getItem("token");
    if (tokenData) {
      setToken(tokenData);
      const userIdFromLocalStorage = localStorage.getItem("user_id");
      setUserId(userIdFromLocalStorage);
    }
  }, [UserProfileData]);

  useEffect(() => {
    setIsRoot(pathname === '/');
  }, [pathname]);

  // For navbar Static ==========
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navData = [
    {
      path: "/",
      title: "Hotel",
      icon: bed
    },
    {
      path: "/flight",
      title: "Flight",
      icon: flight
    },


    {
      path: "/car-rental",
      title: "Car Rental",
      icon: car
    },
  ];
  const navDataMobile = [
    {
      path: "/",
      title: "Hotel",
      icon: bed
    },
    {
      path: "/flight",
      title: "Flight",
      icon: flight
    },


    {
      path: "/car-rental",
      title: "Car ",
      icon: car
    },
  ];
  const handleSignOut = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    localStorage.removeItem("token");
    localStorage.removeItem("pre_route");

    // Remove a cookie
    Cookies.remove('token');
    signOut(auth).then(() => {
      // Sign-out successful.
    }).catch((error) => {
      console.log(error)
      // An error happened.
    });
    //  console.log("Cookie Removed");
    router.push("/login");
    // page reload 
    window.location.reload()
  }
  // Check if localStorage is available
  // useEffect(() => {
  //   if (typeof window !== 'undefined' && window.localStorage) {
  //     const tokenData = localStorage.getItem('token');
  //     if (tokenData) {
  //       setToken(tokenData)
  //     }
  //   }

  // }, [userId, token, userData ])
  // useEffect(() => {
  //   // console.log("Navber:", token)
  //    // Set a cookie
  //    Cookies.set('token', token, { expires: 7 }); // expires in 7 days

  //    // Get a cookie
  //    const storedToken = Cookies.get('token');
  //   //  console.log("Cookie Value:", storedToken);
  // },[token])
  // console.log(userData)
  return (
    <nav className={`z-50  w-full fixed top-0 left-0 right-0 py-3  shadow-md  ${isSticky ? " bg-white nav_shadow" : "bg-white "}`}>
      <div className={`main_container flex justify-between items-center  ${isSticky ? "" : "navber_border"}`}>
        {/* Logo side here >>>>>>>>>>>>>>>> */}
        <div className="w-1/4">
          <Link href="/">
            <Image
              src={logo}
              alt="logo"
              width={200}
              className="w-20 md:w-24"
            />
          </Link>
        </div>
        {/* NAv manu side here >>>>>>>>>>>>>>>> */}
        <div className={`absolute ${navToggle ? "left-0" : "left-[-120%] w-1/2 "
          } top-[4.5rem] flex w-full flex-col pb-3 pt-2 transition-all duration-300  lg:static lg:w-[unset] lg:flex-row bg-white lg:bg-transparent lg:pb-0 lg:pt-0 `}
        >
          <ul className="nav_manu flex pl-10 md:pl-0  lg:flex-row items-start md:items-center justify-center gap-3 px-1  ">
            {navData.map(({ path, title, icon }) => (
              <li key={path} className="">
                <NavLink
                  onClick={() => setNavToggle(false)}
                  href={path}
                  activeClassName="nav_active bg-secondary"
                  exact={path === "/"}
                  className="flex items-center text-xs md:text-sm font-semibold bg-[#F3FDFD] gap-2 p-1  px-3 text-[#656565] rounded shadow uppercase"
                >
                  <span className="text-md md:text-xl"> {icon}</span>
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        {/* only for mobile devise manu ===================== */}
        <MobileNavManu setNavToggle={setNavToggle} navData={navDataMobile}></MobileNavManu>
        {/* Right side here >>>>>>>>>>>>>>>> */}
        <div className="right_side  w-1/4">
          <div className="flex justify-end items-center ">
            {
              token
                ?
                <div className="flex items-center gap-2">
                 <Link href="/dashboard/profile" className="text-secondary hidden md:block font-bold text-xs uppercase">{userData?.name}</Link>
                  <div className="dropdown dropdown-end">
                  <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 profile_border  rounded-full">
                      {isLoading ? <Image src={adminProfileImg}  alt="Profile image" /> : <Image width={100} height={100} src={userData?.image ? userData?.image : adminProfileImg}  alt="Profile image" />}


                    </div>
                  </label>
                  <ul tabIndex={0} className="dropdown-content mt-3 rounded shadow-md bg-base-100  w-52">
                  <Link href="/dashboard/profile" className="text-secondary mx-6 pt-10 md:hidden font-bold text-xs uppercase">{userData?.name}</Link>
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
                :
                <Link href="/login"><button className="btn-active btn-secondary md:p-4 rounded-md shadow-lg text-xs md:text-sm btn-xs   md:px-5 p-[5px] text-white  hover:bg-primary transition flex items-center gap-1 md:gap-2"><span className="text-sm md:text-xl "><FaCircleUser /></span> <span className="text-[10px] md:text-xs">SIGN IN</span></button></Link>
            }
          </div>
        </div>
        {/* Right toggle bar for mobile  */}
        <label className="swap-rotate swap   bg-white rounded-full h-9 w-9  hidden">
          <input
            checked={navToggle}
            onChange={() => setNavToggle((pre) => !pre)}
            type="checkbox"
          />
          <svg
            className="swap-off fill-current"
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 512 512"
          >
            <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
          </svg>
          <svg
            className="swap-on fill-current"
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 512 512"
          >
            <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
          </svg>
        </label>
      </div>
    </nav >
  );
};

export default Navbar;
