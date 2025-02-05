import KnowledgeBase from "../Component/HotelPages/KnowledgeBase/KnowledgeBase";


export const metadata = {
    title: "Frequently Asked Questions | FARE - Online Booking Help",
    description: "Get answers to common questions about FARE's online hotel booking services. Find details on payments, cancellations, and booking policies.",
  };
  
const FAQ = () => {
    return (
        <div className='my-8 md:pt-5'>
        <div className='main_container'>
            <KnowledgeBase></KnowledgeBase>
        </div>
    </div>
    );
};

export default FAQ;
