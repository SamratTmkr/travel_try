import React, { useState } from 'react';
import { InfoIcon, ArrowUpCircleIcon } from './icons';

const faqData = [
    {
        question: "How do I book a trip?",
        answer: "Simply enter your destination, travel dates, and preferred options (flights, hotels, activities), then proceed to checkout to confirm your booking. Our platform will guide you through each step seamlessly."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and various other digital payment methods depending on your region. All transactions are secure and encrypted."
    },
    {
        question: "Can I get a refund if I cancel my booking?",
        answer: "Refund policies vary depending on the specific booking (flight, hotel, etc.) and the provider's terms. You can find the cancellation policy for your booking in your confirmation email and on the booking details page."
    },
    {
        question: "Are there any hidden fees?",
        answer: "We believe in transparency. All costs, including taxes and fees, are displayed upfront before you confirm your booking. There are no hidden charges."
    },
    {
        question: "How do I find the best travel deals?",
        answer: "Subscribe to our newsletter and enable notifications to receive exclusive deals and promotions. You can also check our 'Deals' section for the latest offers on flights and hotels."
    }
];

interface AccordionItemProps {
    item: { question: string; answer: string };
    isOpen: boolean;
    onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-300 last:border-b-0">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-4 px-5 bg-white/60 rounded-t-lg focus:outline-none"
                aria-expanded={isOpen}
            >
                <span className="font-semibold text-gray-800">{item.question}</span>
                <span className="text-gray-500">
                    {isOpen ? <ArrowUpCircleIcon className="w-6 h-6" /> : <InfoIcon className="w-6 h-6" />}
                </span>
            </button>
            {isOpen && (
                <div className="p-5 bg-white/60 rounded-b-lg">
                    <p className="text-gray-600">{item.answer}</p>
                </div>
            )}
        </div>
    )
}

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleItemClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <section className="bg-[#E0EFFF] rounded-3xl p-6 sm:p-10 my-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Frequently Asked Questions</h2>
            <div className="max-w-3xl mx-auto bg-white/30 backdrop-blur-sm rounded-xl shadow-md p-2">
                {faqData.map((item, index) => (
                    <AccordionItem
                        key={index}
                        item={item}
                        isOpen={openIndex === index}
                        onClick={() => handleItemClick(index)}
                    />
                ))}
            </div>
        </section>
    );
};

export default FAQ;
