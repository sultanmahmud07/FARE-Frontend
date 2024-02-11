import ProfileDetails from "@/app/Component/HotelPages/DashBoard/MyAccount/ProfileDetails";
import PasswordChange from "@/app/Component/HotelPages/DashBoard/MyAccount/PasswordChange";

export default async function page (){
    return (
        <div>
            <ProfileDetails></ProfileDetails>
            <PasswordChange></PasswordChange>
        </div>
    )
}
