

import Link from "next/link";
const FAQ = () => {
    const data = [
        {
            title: "How often should elevators be inspected and maintained?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
        {
            title: "How often should elevators be inspected and maintained?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
        {
            title: "How often should elevators be inspected and maintained?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
        {
            title: "How often should elevators be inspected and maintained?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
        {
            title: "How often should elevators be inspected and maintained?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
    ]

    return (
        <section id="faq_section" className="mb-16 ">
            <div className="main_container  pt-2 rounded-md">
                <h2 className="text-2xl md:text-3xl  text-center my-3 lg:my-8">Frequently Asked<span className="text-primary"> Questions</span> <span className="title_style bg-green-500 h-2 absolute bottom-0 left-0 w-6"></span></h2>
                {/* All faq here  */}
                <div className="faq_container m-4 ">
                    {/* {
                        data.map((item, i) => {
                            return (
                                <div key={i} className="collapse  collapse-arrow bg-[#EAFBFB] rounded-md shadow px-5 my-2">
                                    <input type="radio" name="my-accordion-2" />
                                    <div className="collapse-title p-0 py-4 text-[#204F5E]  font-semibold">
                                       {item.title}
                                    </div>
                                    <div className="collapse-content text-sm text-[]">
                                        <p>{item.dis}</p>
                                    </div>
                                </div>
                            )
                        })
                    } */}
                    <div  className="collapse  collapse-arrow bg-[#EAFBFB] rounded-md shadow px-5 my-2">
                        <input type="radio" name="my-accordion-2" />
                        <div className="collapse-title p-0 py-4 text-[#204F5E]  font-semibold">
                            {"How do I book my room on Fare.com.bd?"}
                        </div>
                        <div className="collapse-content text-sm text-[]">
                            <span className="font-semibold text-base mb-2">Please follow the below steps</span>
                            <ul className="list-disc">
                                {/* <li>Please follow the below steps</li> */}
                                <li>Click the <strong>Hotel is</strong> tab from our homepage.</li>
                                <li>Enter your destination and expected date.</li>
                                <li>Click the <strong>Search</strong> button. You will get a page with multiple hotel listings, which will make it easy to find the hotel of your choice.</li>
                                <li>First, click on see details and get the full hotel details. Then select a room from the available rooms. </li>
                                <li>Then click continue, and show a sign-in page (dose not have an account? please sign up) which will take you to a booking page where you will need to update your information.</li>
                                <li>Finally, pay through your card or MFS to complete your booking.</li>
                               
                            </ul>
                        </div>
                    </div>
                    <div  className="collapse  collapse-arrow bg-[#EAFBFB] rounded-md shadow px-5 my-2">
                        <input type="radio" name="my-accordion-2" />
                        <div className="collapse-title p-0 py-4 text-[#204F5E]  font-semibold">
                            {"Why do I need a travel agent?"}
                        </div>
                        <div className="collapse-content text-sm text-[]">
                            <ul className="list-disc">
                                <li>A good travel agent is a travel expert who understands everything associated with planning and booking the perfect trip.</li>
                                <li>There are many reasons to book your trip with Fare.com.bd</li>
                                <li>The fully hassle-free booking and budget-friendly price, so that the customers can enjoy the travel very well.</li>
                                <li>Fare.com.bd works day & night to make it more user-friendly for our valuable customers.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="collapse  collapse-arrow bg-[#EAFBFB] rounded-md shadow px-5 my-2">
                        <input type="radio" name="my-accordion-2" />
                        <div className="collapse-title p-0 py-4 text-[#204F5E]  font-semibold">
                            {"Why should I book my trip with Fare.com.bd?"}
                        </div>
                        <div className="collapse-content text-sm text-[]">
                            <p>{"Convenience, price comparison, and the ability to book multiple travel services in one place are some of the advantages. Fare.com.bd may also offer exclusive deals and discounts."}</p>
                        </div>
                    </div>
                    <div className="collapse  collapse-arrow bg-[#EAFBFB] rounded-md shadow px-5 my-2">
                        <input type="radio" name="my-accordion-2" />
                        <div className="collapse-title p-0 py-4 text-[#204F5E]  font-semibold">
                            {"When can I book my trip with Fare.com.bd?"}
                        </div>
                        <div className="collapse-content text-sm text-[]">
                            <p>{"You can book your trip with us at any time. We are available to help you plan your next adventure, and we offer a wide range of services, including flight, hotel bookings, and car rental services."}</p>
                        </div>
                    </div>
                    <div className="collapse  collapse-arrow bg-[#EAFBFB] rounded-md shadow px-5 my-2">
                        <input type="radio" name="my-accordion-2" />
                        <div className="collapse-title p-0 py-4 text-[#204F5E]  font-semibold">
                            {"Will you be available while I am on my vacation?"}
                        </div>
                        <div className="collapse-content text-sm text-[]">
                            <p>{"Yes, we will be available to answer any questions or address any concerns that you may have. You can get in touch with us anytime. We are committed to providing unparalleled service and helping our clients create memorable vacations that they will always remember."}</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center md:mt-7">
                   <Link href="/faq">
                   <button type="button" className="btn btn-sm btn-primary btn-outline">
                        See more
                    </button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FAQ;