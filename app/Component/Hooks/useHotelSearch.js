"use client";
import axios from "axios";
import { BASEURL } from "@/Constant";
import { useState, useEffect } from "react";

const useHotelSearch = (props) => {
  const { 
    checkin, 
    checkout, 
    location, 
    adult, 
    child, 
    total_rooms 
  } = props;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);

      try {
        const response = await axios.get(
         `${BASEURL}/user/hotels?searchTerm=${location}&child=${child}&adult=${adult}&total_room=${total_rooms}&check_in_date=${checkin}&check_out_date=${checkout}`
        );

        console.log("API Response:", response.data);
        setData(response.data);
      } catch (err) {
        console.error("Error fetching hotels:", err);
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    if (checkin && checkout && location) {
      fetchHotels();
    }

    // Cleanup function for unmount or cancel
    return () => {
      // Optional: Add AbortController for axios if needed
    };
  }, [checkin, checkout, location, adult, child, total_rooms]);

  return { data, loading, error };
};

export default useHotelSearch;
