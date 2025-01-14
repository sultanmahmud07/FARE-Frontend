import { BASEURL } from "@/Constant";
import couponIcon from "@@/assets/payment2/coupon/icon.png"
import axios from "axios";
import Image from 'next/image'
import Link from 'next/link'
import { useContext, useEffect, useState } from "react";
import InputDocument from "./InputDocument";
import { AuthContext } from "@/Context/AuthProvider";

const GetCoupon = ({ selectedRooms }) => {
      const [allCoupons, setAllCoupons] = useState([]);
      const [inputValue, setInputValue] = useState("")
      const [isValidCoupon, setIsValidCoupon] = useState(false);
      const [inValidCoupon, setInValidCoupon] = useState(false);
      const { setSelectedCoupon, selectedCoupon, setDocForCoupon } = useContext(AuthContext)

      const fetchData = async () => {
            try {
                  const response = await axios.get(`${BASEURL}/user/coupons/${selectedRooms[0]?.hotel_id}`,
                        {
                              headers: {
                                    Accept: 'application/json',
                                    'Content-Type': 'application/json',
                                    Authorization: localStorage.getItem("token")
                              }
                        }
                  );
                  setAllCoupons(response?.data?.data);
            } catch (error) {
                  console.error('Error fetching coupon data:', error);
            }
      };
      useEffect(() => {
            fetchData();
      }, [selectedRooms?.hotel_id]);

      const handleCouponSelection = (coupon) => {
            setSelectedCoupon(coupon);
      };

      const handleApplyCouponAndCheckValidation = async () => {
            const data = {
                  couponCode: inputValue,
                  hotelId: selectedRooms[0]?.hotel_id
            }
            try {
                  const response = await axios.post(`${BASEURL}/user/validate-coupon`, data,
                        {
                              headers: {
                                    Accept: 'application/json',
                                    'Content-Type': 'application/json',
                                    Authorization: localStorage.getItem("token")
                              }
                        }
                  );
                  setSelectedCoupon(response?.data?.data[0]);
                  if (response?.data?.success) {
                        setIsValidCoupon(true)
                        setInValidCoupon(false)
                        setInputValue("")
                  }

            } catch (error) {
                  console.error('Error coupon data:', error);
                  setInValidCoupon(true)
                  setIsValidCoupon(false)
            }
      }
      const handleCancelCoupon = () => {
            setSelectedCoupon(null);
            setDocForCoupon(null);
      };

  
      return (
            <div className="box bg-white shadow-md rounded-md p-5 md:p-6">
                  <h2 className="text-center bg-primary p-2 my-2 md:my-6 uppercase font-semibold text-base text-white">Get Your Coupon</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-5">
                        {
                              allCoupons?.map((item, i) => {
                                    return (
                                          <div key={i} className="ll">
                                                <div id='box'  className={`form-control  bg-[#F1F1F1] hover:bg-[#E9F8FD] rounded  ${selectedCoupon === item.id ? 'bg-[#E9F8FD] ring  ring-secondary' : ''
                                                      }`}
                                                      onClick={() => handleCouponSelection(item)}>
                                                      <label className="label flex gap-2 cursor-pointer p-3 w-full">
                                                            <div className="w-5 h-full mt-1 flex items-start">
                                                                  <Image
                                                                        src={couponIcon}
                                                                        alt="coupon-icon"
                                                                        width={100}
                                                                        height={100}
                                                                        className="w-full"
                                                                  />
                                                            </div>
                                                            <div className="w-full">
                                                                  <h5 className='flex justify-between items-center w-full'>
                                                                        <span className="label-text">{item?.name}</span>
                                                                        <input type="radio" checked={selectedCoupon?._id == item?._id} name="radio-10" className="radio checked:bg-secondary" />
                                                                  </h5>
                                                                  <p className='text-sm text-primary'>{item?.discType == "fixedAmount" ? `${item?.discAmount} TK` : `${item?.discAmount}%`} for <span className="text-yellow-500 uppercase">( {item?.type} )</span></p>
                                                                  <span className='text-xs'>{item?.note}</span><br></br>
                                                                  <Link href={"/terms-conditions"} className='text-[10px] inline-block text-primary mt-2'>{"Terms & Condition"}</Link>
                                                            </div>
                                                      </label>
                                                </div>
                                                {/* Add document  */}
                                                {
                                                      item?.type == "general" ?
                                                            null
                                                            :
                                                           <InputDocument
                                                           item={item}
                                                           ></InputDocument>
                                                }
                                          </div>
                                    )
                              })
                        }
                  </div>
                  {
                         selectedCoupon && 
                          <div className="py-2">
                              <span onClick={handleCancelCoupon} className='text-sm hover:underline font-semibold text-yellow-500 cursor-pointer'>Don't apply</span>
                         </div>
                  }
                  <div className="py-4 md:py-6">
                        <p className='font-bold text-sm uppercase mb-2'>Apply your coupon:</p>
                        <div className="join text-black w-full shadow-md border border-primary">
                              <input
                                    onChange={(e) => setInputValue(e.target.value)}
                                    value={inputValue}
                                    type="text"
                                    required
                                    placeholder="Enter your coupon code"
                                    className={`bg-blue-50  outline-none px-5 join-item w-full ${isValidCoupon ? '' : 'border-red-500'}`} // Add red border when email is not valid
                              />
                              <button
                                    type="button"
                                    onClick={handleApplyCouponAndCheckValidation}
                                    className=" bg-primary w-36 md:w-40 py-4 font-semibold hover:bg-secondary text-center join-item text-white"
                              >
                                    Apply Now
                              </button>

                        </div>
                        {isValidCoupon && <p className="text-green-500 my-2 text-sm">Your coupon added successfully.</p>}
                        {inValidCoupon && <p className="text-red-500 my-2 text-sm">Ops, please enter a valid coupon code.</p>}
                  </div>
            </div>
      )
}

export default GetCoupon