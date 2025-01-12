import { useRef } from "react";
import { BsDownload } from 'react-icons/bs';
import { useReactToPrint } from 'react-to-print';
import logo from "@@/assets/Logo/logo.png"
import Image from 'next/image';

const DownloadPDF = () => {
      const componentRef = useRef();
      const handlePrint = useReactToPrint({
            content: () => componentRef.current,
      });

      return (
            <div>
                  <button onClick={handlePrint} className="flex items-center shadow-md p-1 px-3 gap-2 rounded-md font-semibold border  cursor-pointer text-sm">
                        <span><BsDownload /></span>
                        <span>Download (PDF)</span>
                  </button>

                  <div ref={componentRef} className="pdf_container bg-white   shadow-md rounded-md  text-gray-600">
                  <div className="grid grid-cols-1 md:grid-cols-2 invoice_border mb-5 pb-5">
                                    <div className="w-full">
                                          <div className="w-1/3 mt-7">
                                                <Image width={400} className='w-full' src={logo} alt="" />
                                          </div>
                                    </div>
                                    <div className="flex items-end flex-col">
                                          <h2 className='text-3xl mb-2 font-semibold text-gray-700'>Invoice</h2>
                                          <h4 className='text-xl font-bold'>fare.com.bd</h4>
                                          <p className='text-sm text-gray-500 md:w-1/2 text-center'>4th Floor, House: 04 Road: 15, Block: D Banani, Dhaka-1213 Bangladesh</p>
                                    </div>
                              </div>
                  </div>
            </div>
      )
}

export default DownloadPDF;