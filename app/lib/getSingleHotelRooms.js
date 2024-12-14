import { BASEURL } from "@/Constant";

export default async function getSingleHotelRooms({ hotelId, searchParams }) {
    // Helper function to format dates as "DD/MM/YYYY"
    const formatToDDMMYYYY = (date) => {
        const d = new Date(date);
        const day = `${d.getDate()}`.padStart(2, "0");
        const month = `${d.getMonth() + 1}`.padStart(2, "0");
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    };

    // Helper function to format dates as "MM/DD/YYYY"
    const formatToMMDDYYYY = (date) => {
        const d = new Date(date);
        const month = `${d.getMonth() + 1}`.padStart(2, "0");
        const day = `${d.getDate()}`.padStart(2, "0");
        const year = d.getFullYear();
        return `${month}/${day}/${year}`;
    };

    const currentDate = new Date();
    const defaultCheckin = formatToMMDDYYYY(currentDate);
    const defaultCheckout =formatToMMDDYYYY(new Date(currentDate.setDate(currentDate.getDate() + 2))
    );

    // Destructure searchParams with default values, fallback to dynamic dates
    const {
        checkin = defaultCheckin,
        checkout = defaultCheckout,
        adult = 1,
        child = 0,
        total_rooms = 1,
    } = searchParams || {};

    // Ensure checkin and checkout dates are formatted as "DD/MM/YYYY"
    const newCheckin = formatToDDMMYYYY(checkin);
    const newCheckout = formatToDDMMYYYY(checkout);
    // const data = {
    //     newCheckin,
    //     newCheckout,
    //     adult,
    //     child,
    //     total_rooms
    // }
    // console.log(data)
    // Fetch data from the API
    const result = await fetch(
        `${BASEURL}/user/room/?hotel_id=${hotelId}&child=${child}&adult=${adult}&total_room=${total_rooms}&check_in_date=${newCheckin}&check_out_date=${newCheckout}`,
        { cache: "no-store" }
    );

    if (!result.ok) {
        throw new Error("There was an error fetching hotel room data");
    }

    return result.json();
}
