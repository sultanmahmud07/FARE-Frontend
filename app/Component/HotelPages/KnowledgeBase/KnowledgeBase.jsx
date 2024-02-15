"use client"
import {
    Accordion,
    AccordionItem,
    AccordionItemButton,
    AccordionItemHeading,
    AccordionItemPanel,
} from 'react-accessible-accordion';

import 'react-accessible-accordion/dist/fancy-example.css';

const KnowledgeBase = () => {
    
    const items = [
        {
            id: 1,
            header: 'Why do I need a travel agent?',
            content: 'o\tA good travel agent is a travel expert who understands everything associated with planning and booking the perfect trip.<br>' +
                'o\tThere are many reasons to book your trip with Fare.com.bd<br>' +
                'o\tThe fully hassle-free booking and budget-friendly price, so that the customers can enjoy the travel very well.<br>' +
                'o\tFare.com.bd works day & night to make it more user-friendly for our valuable customers.<br>'
        },
        {
            id: 2,
            header: 'Why should I book my trip with Fare.com.bd?',
            content: 'Convenience, price comparison, and the ability to book multiple travel services in one place are some of the advantages. Fare.com.bd may also offer exclusive deals and discounts.'
        },
        {
            id: 3,
            header: 'How do I book my room on Fare.com.bd?',
            content: 'Please follow the below steps:<br>' +
                'o\tClick the <b>Hotel\'s</b> tab from our homepage.<br>' +
                'o\tEnter your destination and expected date.<br>' +
                'o\tClick the <b>Search</b> button. You will get a page with multiple hotel listings, which will make it easy to find the hotel of your choice.<br>' +
                'o\tFirst, click on <b>see details</b> and get the full hotel details. Then <b>select </b> a <b>room</b> from the available rooms. <br>' +
                'o\tThen click <b>continue</b>, and show a sign-in page (<b>Don\'t have an Account? Please Sign Up</b>) which will take you to a booking page where you will need to update your information.<br>' +
                'o\tFinally, pay through your card or MFS to complete your booking.<br>'
        },
        {
            id: 4,
            header: 'When can I book my trip with Fare.com.bd?',
            content: 'You can book your trip with us at any time. We are available to help you plan your next adventure, and we offer a wide range of services, including flight, hotel bookings, and car rental services.'
        },
        {
            id: 5,
            header: 'Will you be available while I am on my vacation?',
            content: 'Yes, we will be available to answer any questions or address any concerns that you may have. You can get in touch with us anytime. We are committed to providing unparalleled service and helping our clients create memorable vacations that they will always remember.'
        },
        {
            id: 6,
            header: 'For a check-in date of today, is it possible to make a booking on the Fare.com.bd website?',
            content: 'You can book your preferred room if you can see the room available on the Fare.com.bd website.'
        },
        {
            id: 7,
            header: 'Is this possible to know why there is more than one rate for the same room type?',
            content: 'Room rates are changeable for one more reason, because of special discounts, offer prices, promotions, and cancellation policies.'
        },
        {
            id: 8,
            header: 'What should I do if I want to book 01 more rooms?',
            content: 'We don\'t have any restrictions for more than one room booking. But before confirming a booking must be confirmed as per hotel rules and policies. For cancelation must be followed hotels and Fare.com.bd policies. '
        },
        {
            id: 9,
            header: 'Why is "Non-refundable" stated next to my room type?',
            content: 'This means when you rent this specific room at that price, you cannot claim a refund even if you want to cancel the room.'
        },
        {
            id: 10,
            header: 'Why has the room rate changed?',
            content: 'Room rates can change anytime due to the Hotel Authorities\' terms and conditions.'
        },
        {
            id: 11,
            header: 'Is this the net price of the room price on the Fare.com.bd website?',
            content: 'Yes, every room rate is inclusive of tax, service charges, and others.'
        },
        {
            id: 12,
            header: 'When sharing a room with their parents, is there an additional charge for children?',
            content: 'This depends solely on the hotel\'s policy which you will find in the terms and conditions section. Also should be cleared before confirming a booking.'
        },
        {
            id: 13,
            header: 'Can I add an extra bed in my room?',
            content: 'Yes, you can easily add an extra bed in your desired room. However, you need to notify us beforehand to get the service on time. An additional charge may apply based on the hotel.'
        },
        {
            id: 14,
            header: 'What kind of payment do you accept?',
            content: 'We accept all kinds of payment methods. You can choose any payment method from, VISA, MASTER CARD, Nexus Card, bKash, and Nagad.'
        },
        {
            id: 15,
            header: 'Do you accept cash payments?',
            content: "We don't accept any cash (as we are a completely one-stop online-based solution we don\'t accept CASH payments). But for customer service related any needs you can visit our office."
        },
        {
            id: 16,
            header: "How do I get my booking confirmation?",
            content: 'Once you confirm your preferred hotel booking, you will get an SMS, Email, and WhatsApp inbox containing your hotel booking information.'
        },
        {
            id: 17,
            header:'What is the cancellation policy for hotel booking on Fare.com.bd?',
            content: 'In the room details section, you will find the cancellation policy for the room. Each room type has different types of cancellation policies.'
        },
        {
            id: 18,
            header: 'How do I apply for a refund/cancellation on Fare.com.bd?',
            content: 'Yes, you can reach us through Customer Support or send an email to sales@fare.com.bd'
        }
    ];

    return (
        <>
            <div className='my-16 '>
                <div className="common-container bg-white p-4 rounded-lg">
                    <h1 className='heading-color faq-title'>Knowledge Base</h1>
                    <Accordion allowZeroExpanded>
                        {items.map((item) => (
                            <AccordionItem key={item.id}>
                                <AccordionItemHeading>
                                    <AccordionItemButton>
                                        {item.header}
                                    </AccordionItemButton>
                                </AccordionItemHeading>
                                <AccordionItemPanel>
                                    <div dangerouslySetInnerHTML={{ __html: item.content }} />
                                </AccordionItemPanel>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </>
    )
}

export default KnowledgeBase;