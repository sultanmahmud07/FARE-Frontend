import { IoLocationOutline } from "react-icons/io5";
import { SlDislike, SlLike } from "react-icons/sl";
import { FaRegEdit, FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { BASEURL } from "@/Constant";
import Spinner from "@/app/Component/Shared/Spinner";
import toast from "react-hot-toast";
import { AiOutlineDelete } from "react-icons/ai";
import Swal from "sweetalert2";

const ReviewHistory = () => {
    const [userId, setUserId] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('user_id');
        }
    });

    const [isLoading, setIsLoading] = useState(true);
    const [reviewData, setReviewData] = useState([]);

    const fetchReviewData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${BASEURL}/user/my-review/${userId}`, {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: localStorage.getItem("token")
                }
            });
            setReviewData(response?.data?.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchReviewData();
        }
    }, [userId]);

    if (isLoading) {
        return <Spinner />;
    }

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return `Booking on ${date.getDate()} ${date.toLocaleString('en-US', { month: 'short' })} ${date.getFullYear()}`;
    };
    // =====================================================
    //         This code for Delete Review Item
    // =====================================================

    const handleDeleteReview = async (review) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const response = await axios.delete(`${BASEURL}/user/delete-my-review/${review?._id}`, {
                        headers: {
                            Authorization: localStorage.getItem("token"),
                        },
                    });

                    // Refresh reviews after successful deletion
                    fetchReviewData();
                    Swal.fire({
                        title: "Deleted!",
                        text: `${response.data.message}`,
                        icon: "success",
                    });

                } catch (error) {
                    toast.error(`${error.response?.data?.message || "Something went wrong"}`);
                    console.log(error.response?.data || error);
                }
            }
        });
    };

    const handleUpdateReview = async (review) => {
        Swal.fire({
          title: "Update Your Review",
          input: "textarea",
          inputValue: review?.texts, // Pre-fill with the existing review
          inputAttributes: {
            autocapitalize: "off",
          },
          showCancelButton: true,
          confirmButtonText: "Update",
          showLoaderOnConfirm: true,
          preConfirm: async (updatedContent) => {
            if (!updatedContent) {
              return Swal.showValidationMessage("Review cannot be empty!");
            }
            try {
              const response = await axios.put(
                `${BASEURL}/user/update-my-review/${review?._id}`,
                { content: updatedContent },
                {
                  headers: {
                    Authorization: localStorage.getItem("token"),
                  },
                }
              );
      
              return response.data; // Return API response for further processing
            } catch (error) {
              Swal.showValidationMessage(
                `Error: ${error.response?.data?.message || "Something went wrong"}`
              );
            }
          },
          allowOutsideClick: () => !Swal.isLoading(),
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: "Updated!",
              text: "Your review has been successfully updated.",
              icon: "success",
            });
      
            // Refresh the review data after successful update
            fetchReviewData();
            toast.success("Review updated successfully!");
          }
        });
      };

    return (
        <div className="flex flex-col gap-3 md:gap-5">
            {reviewData?.length > 0 ? (
                reviewData.map((item, index) => (
                    <div key={index} className="p-5 md:px-8 shadow-md rounded border">
                        <h5 className="text-sm font-normal my-2">{formatDate(item?.createdAt)}</h5>
                        <div className="flex flex-col md:flex-row md:items-center gap-3 text-sm">
                            <div className="w-20 h-20">
                                <Image src={item?.hotelLogo} width={100} height={100} className="rounded w-full object-cover" alt="Hotel-image" />
                            </div>
                            <div>
                                <h5 className="text-lg">{item?.hotelName}</h5>
                                <p className="flex items-center">
                                    <span className="me-2"><IoLocationOutline /></span>{item.hotelAddress}
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 md:mt-10">
                            <div className="flex items-center justify-between">
                                <div className="flex">
                                    {/* Display stars based on the rating */}
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar
                                            key={star}
                                            className={star <= item.ratting ? "text-yellow-500" : "text-gray-300"}
                                        />
                                    ))}
                                </div>
                                <div className="flex items-center gap-2 md:gap-3">
                                    <div className="flex items-center gap-3 md:gap-5">
                                        <SlLike className="" />
                                        <SlDislike className="" />
                                    </div>
                                    <button onClick={() => handleDeleteReview(item)} className="review-btn flex items-center gap-2 bg-primary p-2 px-3 md:px-5 text-sm md:text-xl rounded shadow text-white"><AiOutlineDelete /></button>
                                    <button onClick={() => handleUpdateReview(item)} className="review-btn flex items-center gap-2 bg-primary p-2 px-3 md:px-7 text-sm rounded shadow text-white"><span className=""><FaRegEdit /></span>Edit</button>
                                </div>
                            </div>
                            <div className="my-5">
                                <p className="text-sm">{item.texts}</p>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <h3 className="text-center text-gray-400 mt-4 py-24">No Review available</h3>
            )}
        </div>
    );
};

export default ReviewHistory;
