

const PropertyFAQ = () => {
    const data = [
        {
            title: "Why do you use Fare.com.bd to book?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
        {
            title: "The benefits include price comparison, convenience & the opportunity to reserve several travel service in one location?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
        {
            title: "Discounts & Special offers can also be available on fare.com.bd?",
            dis: "How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained? How often should elevators be inspected and maintained?"
        },
    ]
    return (
        <div className='grid grid-cols-1 md:grid-cols-8 md:gap-3 my-4 md:my-6 bg-white p-5 md:py-9 rounded-md shadow '>
            <div className="col-span-2">
                <h2 className='text-2xl my-3'>Frequently asked question</h2>
            </div>
            <div className="col-span-6">
                <div className="faq_container ">
                    {
                        data.map((item, i) => {
                            return (
                                <div key={i} className="collapse rounded-none collapse-arrow ">
                                    <input type="radio" name="my-accordion-2" />
                                    <div className="collapse-title text-sm p-0 py-2  font-semibold">
                                        {item.title}
                                    </div>
                                    <div className="collapse-content text-sm p-0">
                                        <p>{item.dis}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default PropertyFAQ