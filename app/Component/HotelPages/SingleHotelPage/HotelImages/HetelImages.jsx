"use client"
import Image from "next/image"
import defaultImage from "@@/assets/default-img/default-img.png"
import img2 from "@@/assets/single-hotel/2.png"
import img3 from "@@/assets/single-hotel/3.png"
import img4 from "@@/assets/single-hotel/4.png"
import img5 from "@@/assets/single-hotel/5.png"
import imgIcon from "@@/assets/single-hotel/more-img.png"
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

const HotelImages = ({ singleHotelData }) => {
    const { hotelId, name, images, price, description, slag, rating, address, facilities, policies, accessibility } = singleHotelData?.data;
    // const data = [
    //     {
    //         id: 1,
    //         img: defaultImage
    //     },
    //     {
    //         id: 2,
    //         img: defaultImage
    //     },
    //     {
    //         id: 3,
    //         img: defaultImage
    //     },
    //     {
    //         id: 4,
    //         img: defaultImage
    //     },
    // ]
    const primaryImage = images[0]?.imageUrl
    console.log("first", singleHotelData)
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                <div className="larg_img h-40 md:h-full lg:h-[24.3rem]">
                <PhotoProvider>
                    <PhotoView src={primaryImage}>
                        <Image
                            src={primaryImage}
                            alt="logo"
                            width={600}
                            height={400}
                            // placeholder="blur"
                            className="w-full  h-full"
                        />
                    </PhotoView>
                    </PhotoProvider>
                </div>
                <PhotoProvider>
                <div className="four_larg_img grid grid-cols-2  gap-1 w-full relative">
                    {
                        images?.slice(1, 5)?.map((img, i) => {
                            // Remove double slashes after "http://192.168.0.131:5000/api"
                            const imageUrlWithoutDoubleSlashes = img?.imageUrl.replace(/\/\/+/g, '/');

                            // console.log("map:", imageUrlWithoutDoubleSlashes);

                            return (
                                <div key={i} className="s_img w-full h-20 md:h-40 lg:h-48">
                                    <PhotoView src={img?.imageUrl}>
                                        <Image
                                            src={imageUrlWithoutDoubleSlashes}
                                            alt="logo"
                                            width={600}
                                            height={400}
                                            // placeholder="blur"
                                            className="w-full h-full"
                                        />
                                    </PhotoView>
                                </div>
                            );
                        })
                    }
                    <div className="absolute bottom-2 right-2 flex items-center  p-3 px-6 rounded-md bg-[#0000008f] text-white gap-2">
                        <Image
                            src={imgIcon}
                            alt="logo"
                            width={50}
                            placeholder="blur"
                            className="w-4 "
                            sizes="100vw"
                        />
                        <span className="text-sm font-semibold">10+</span>
                    </div>
                </div>
                </PhotoProvider>
            </div>
      
    )
}

export default HotelImages