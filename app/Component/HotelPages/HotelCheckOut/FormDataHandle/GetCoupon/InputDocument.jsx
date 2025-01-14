import { useContext, useState } from 'react';
import { BiDownload } from 'react-icons/bi';
import { ImDownload } from 'react-icons/im';
import { AiFillCloseCircle } from 'react-icons/ai';
import { AuthContext } from '@/Context/AuthProvider';

const InputDocument = ({ item }) => {
    const [previousImage, setPreviousImage] = useState(null); // To store the initial/previous image URL
    const { selectedCoupon, docForCoupon, setDocForCoupon } = useContext(AuthContext);

    const handleImageChange = (e) => {
        const file = e.target.files[0]; // Select only the first file
        if (file) {
            // Convert the file to Base64 format
            const reader = new FileReader();
            reader.onload = () => {
                setDocForCoupon(reader.result); // Store the Base64 string directly in state
                setPreviousImage(null); // Clear the previous image when a new one is selected
            };
            reader.readAsDataURL(file); // Start the file reading
        }
    };

    const handleRemoveImage = () => {
        setDocForCoupon(null); // Clear the Base64 string
        setPreviousImage(null); // Clear the previous image if applicable
    };

    return (
        <div className={`w-full pt-2 ${selectedCoupon?._id === item?._id ? "block" : "hidden"}`}>
            {!docForCoupon && !previousImage && (
                <label
                    htmlFor="image-input"
                    className="flex bg-white items-center justify-center gap-5 w-full rounded-lg cursor-pointer border-2 border-dashed border-gray-300 hover:bg-gray-100 px-4 py-2 transition duration-300"
                >
                    <span className="text-blue-400 font-bold text-xl">
                        <BiDownload />
                    </span>
                    <input
                        id="image-input"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={handleImageChange}
                    />
                </label>
            )}

            {docForCoupon && (
                <div className="relative mt-4">
                    <img
                        src={docForCoupon} // Use the Base64 string as the image source
                        alt="Selected"
                        className="w-full max-h-64 object-contain rounded-lg"
                    />
                    <button
                        onClick={handleRemoveImage}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition duration-300"
                    >
                        <AiFillCloseCircle size={24} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default InputDocument;
