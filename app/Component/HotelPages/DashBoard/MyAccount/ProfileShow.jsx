const ProfileShow = ({userData}) => {
    return (
        <>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.name ? userData?.name : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.gender ? userData?.gender : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.age ? userData?.age : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.phone ? userData?.phone : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full " defaultValue={`${userData?.email ? userData?.email : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.present_address ? userData?.present_address : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.permanent_address ? userData?.permanent_address : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.marital_status ? userData?.marital_status : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.nid ? userData?.nid : "N/A"}`} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={`${userData?.religion ? userData?.religion : "N/A"}`} readOnly/></div>
        </>
    );
};

export default ProfileShow;
