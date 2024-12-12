import { BASEURL } from "@/Constant";

export default async function getSingleHotelRooms({ hotelId, searchParams }) {
    let { checkin, checkout, adult, child, total_rooms } = searchParams;

    const formatDate = (date) => {
        const [month, day, year] = date.split("/");
        return `${day}/${month}/${year}`;
    };

    // Reformat the checkin and checkout dates
   const newCheckin = formatDate(checkin);
   const newCheckout = formatDate(checkout);

    const result = await fetch(
        `${BASEURL}/user/room/?hotel_id=${hotelId}&child=${child}&adult=${adult}&total_room=${total_rooms}&check_in_date=${newCheckin}&check_out_date=${newCheckout}`,
        { cache: 'no-store' }
    );

    if (!result.ok) {
        throw new Error("There was an error fetching hotel room data");
    }

    return result.json();
}
