import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { FaUserTie, FaPlus, FaMinus, FaChild, FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { MdDeleteOutline } from 'react-icons/md';

const ManageGuests = ({roomData, setRoomData, handleCloseBox }) => {
  const pathname = usePathname();
  const [hotelRoomPage, setHotelRoomPage] = useState(false)
  // const defaultRoomData = [
  //   {
  //     adult: 1,
  //     child: [
  //       // {
  //       //   name: 'child 1',
  //       //   age: 12,
  //       // },
  //       // {
  //       //   name: 'child 2',
  //       //   age: 10,
  //       // },
  //     ],
  //   },
  // ];

  // const [roomData, setRoomData] = useState(() => {
  //   if (typeof window !== 'undefined') {
  //     const roomDataFromLocalStorage = localStorage.getItem('room_data');
  //     return roomDataFromLocalStorage
  //       ? JSON.parse(roomDataFromLocalStorage)
  //       : defaultRoomData;
  //   }
  //   return defaultRoomData;
  // });

  const [activeRoom, setActiveRoom] = useState(0);

  const toggleGuestContainer = (index) => {
    setActiveRoom(index === activeRoom ? -1 : index);
  };
  const removeRoom = () => {
    if (roomData.length > 1) {
      const updatedRoomData = [...roomData];
      updatedRoomData.splice(activeRoom, 1);
      setRoomData(updatedRoomData);

      // Set the active room to the last room if the removed room was the last one
      const newActiveRoom = activeRoom === roomData.length - 1 ? activeRoom - 1 : activeRoom;
      setActiveRoom(newActiveRoom);
    }
  };

  const addRoom = () => {
    const newRoom = {
      adult: 1,
      child: [],
    };
    setRoomData([...roomData, newRoom]);
    setActiveRoom(roomData.length); // Set the new room as active
  };


  const updateAdults = (increment) => {
    const updatedRoomData = [...roomData];
    const newAdultValue = Math.max(updatedRoomData[activeRoom].adult + (increment ? 1 : -1), 1);
    updatedRoomData[activeRoom].adult = newAdultValue;
    setRoomData(updatedRoomData);
  };

  const updateChildren = (increment) => {
    const updatedRoomData = [...roomData];
    if (increment) {
      updatedRoomData[activeRoom].child.push({
        name: `child ${updatedRoomData[activeRoom].child.length + 1}`,
        age: 1, // Set default age or adjust as needed
      });
    } else {
      updatedRoomData[activeRoom].child.pop();
    }
    setRoomData(updatedRoomData);
  };

  const deleteChild = (childIndex) => {
    const updatedRoomData = [...roomData];
    updatedRoomData[activeRoom].child.splice(childIndex, 1);
    setRoomData(updatedRoomData);
  };
  const updateChildAge = (childIndex, selectedAge) => {
    const updatedRoomData = [...roomData];
    updatedRoomData[activeRoom].child[childIndex].age = parseInt(selectedAge, 10);
    setRoomData(updatedRoomData);
  };

  // Save roomData to localStorage whenever it changes
  useEffect(() => {
    // Check if localStorage is available before using it
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('room_data', JSON.stringify(roomData));
    }
  }, [roomData]);

  useEffect(() => {
    if(pathname == "/hotel/search-hotel" || pathname == "/"){
     setHotelRoomPage(false)
    }else{
      setHotelRoomPage(true)
      // console.log("Room Page")
    }
  },[pathname])
  // console.log("My Data:",hotelRoomPage)
  return (
    <div className={`bg-white shadow z-10 w-full text-xs absolute p-2 rounded left-0  ${hotelRoomPage ? "top-10" : "md:left-[-40px] md:top-[4.1rem] md:w-80"}`}>
      <div className="room_container flex flex-col gap-2">
        {roomData?.map((room, i) => {
          return (
            <div key={i} className="room">
              <div
                id="room_title"
                className="flex px-2 items-center justify-between text-sm uppercase text-center text-white bg-secondary py-1 cursor-pointer"
                onClick={() => toggleGuestContainer(i)}
              >
                <span>Room no 0{i + 1}</span>
                {activeRoom === i ? <FaAngleUp /> : <FaAngleDown />}
              </div>
              <div
                className={`guest_container flex flex-col gap-1 ${activeRoom === i ? 'visible' : 'hidden'
                  }`}
              >
                <h6 className="text-sm border-b border-b-secondary p-2 text-[#656565] font-semibold grid grid-cols-2">
                  <p className="flex items-center gap-2 md:gap-3">
                    <span className="text-base block"><FaUserTie /></span>
                    <span className="block mt-1">Adult</span>
                  </p>
                  <p className="flex items-center gap-3 justify-between">
                    <span
                      id='remove_adult'
                      onClick={() => updateAdults(false)}
                      className="text-sm w-5 cursor-pointer"
                    >
                      <FaMinus />
                    </span>
                    <span className="bg-[#EAFBFB] border border-[#D5F1F1] flex items-center justify-center rounded-sm w-full p-2  text-black font-bold">
                      {room.adult}
                    </span>
                    <span
                      id='add_adult'
                      onClick={() => updateAdults(true)}
                      className="text-sm w-5 cursor-pointer"
                    >
                      <FaPlus />
                    </span>
                  </p>
                </h6>
                <div className="child_container">
                  <h6 className="text-sm  p-2 text-[#656565] font-semibold grid grid-cols-2">
                    <p className="flex items-center gap-2 md:gap-3">
                      <span className="text-base block"><FaChild /></span>
                      <span className="block mt-1">Children</span>
                    </p>
                    <p className="flex items-center gap-3 justify-between">
                      <span
                        id='remove_child'
                        onClick={() => updateChildren(false)}
                        className="text-sm w-5 cursor-pointer"
                      >
                        <FaMinus />
                      </span>
                      <span className="bg-[#EAFBFB] border border-[#D5F1F1] flex items-center justify-center rounded-sm w-full p-2  text-black font-bold">
                        {room?.child?.length}
                      </span>
                      <span
                        id='add_child'
                        onClick={() => updateChildren(true)}
                        className="text-sm w-5 cursor-pointer"
                      >
                        <FaPlus />
                      </span>
                    </p>
                  </h6>
                  <div className="all_child_old_container mt-1 ml-4 md:ml-8 flex flex-col gap-2">
                    {room?.child.map((child, i) => (
                      <div id='chil_item' key={i} className="child flex items-center justify-between gap-2">
                        <div className="select_age flex items-center justify-between gap-2 px-2 rounded bg-[#EAFBFB] border border-[#D5F1F1]  w-full">
                          <span className='text-[#000] text-sm font-semibold'>{`Child ${i + 1} age`}</span>
                          <select
                            name='age'
                            className="select h-7 select-sm w-ful"
                            value={child.age}
                            onChange={(e) => updateChildAge(i, e.target.value)}
                          >
                            <option value={1}>(1 years)</option>
                            <option value={2}>(2 years)</option>
                            <option value={3}>(3 years)</option>
                            <option value={4}>(4 years)</option>
                            <option value={5}>(5 years)</option>
                            <option value={6}>(6 years)</option>
                            <option value={7}>(7 years)</option>
                            <option value={8}>(8 years)</option>
                            <option value={9}>(9 years)</option>
                            <option value={10}>(10 years)</option>
                            <option value={11}>(11 years)</option>
                            <option value={12}>(12 years)</option>
                          </select>
                        </div>
                        <span
                          id='delete_child'
                          onClick={() => deleteChild(i)}
                          className="text-xl cursor-pointer p-1"
                        >
                          <MdDeleteOutline />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-8">
        <div className="grid grid-cols-2 gap-2 my-2">
          <button
            id='delete_room'
            onClick={() => removeRoom()}
            className="w-full flex items-center justify-center gap-1 btn border border-secondary hover:bg-secondary hover:text-white btn-xs rounded-none text-secondary bg-white text-sm"
          >
            <span className="text-sm w-5 cursor-pointer"><FaMinus /></span> <span>Room</span>
          </button>
          <button
            id='add_room'
            onClick={() => addRoom()}
            className="w-full flex items-center justify-center gap-1 btn border border-secondary hover:bg-secondary hover:text-white btn-xs rounded-none text-secondary bg-white text-sm"
          >
            <span className="text-sm w-5 cursor-pointer"><FaPlus /></span><span>Room</span>
          </button>
        </div>
        <button
          onClick={handleCloseBox}
          className="w-full btn btn-secondary btn-sm rounded text-white text-sm"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default ManageGuests;
