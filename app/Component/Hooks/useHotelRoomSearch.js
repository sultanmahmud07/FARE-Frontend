"use client"
import axios from 'axios';
import { BASEURL } from '@/Constant';
import { useState, useEffect } from 'react';

const useHotelRoomSearch = (props) => {
  const { checkin, checkout, location, adult, child, total_rooms } = props;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BASEURL}/user/room`, {
          params: {
            searchTerm: location,
            child: child,
            adult: adult,
            total_room: total_rooms,
            check_in_date: checkin,
            check_out_date: checkout
          }
        });
        console.log(response.data)
        setData(response.data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchData();

    // Clean-up function
    return () => {
      // Any clean-up code if needed
    };
  }, [checkin, checkout, location, adult, child, total_rooms]);

  return { data, loading, error };
};

export default useHotelRoomSearch;