const ProfileShow = ({userData}) => {
    return (
        <>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.name} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.gender} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.age} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.phone} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full " defaultValue={userData?.email} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.present_address} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.permanent_address} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.marital_status} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.nid} readOnly/></div>
            <div className='my-account'><input type="text" className="grow w-full capitalize" defaultValue={userData?.religion} readOnly/></div>
        </>
    );
};

export default ProfileShow;
