// "use client";

// import { useState } from "react";
// import { Phone, Mail, MessageSquare, HelpCircle, ChevronDown } from "lucide-react";
// // import "../user.css"
// interface FAQItem {
//     question: string;
//     answer: string;
// }

// const faq: FAQItem[] = [
//     {
//         question: "How can I cancel my booking?",
//         answer:
//             "You can cancel your booking under the ‘My Bookings’ section. Cancellation policy depends on the property rules.",
//     },
//     {
//         question: "How do I get a refund?",
//         answer:
//             "Refunds are processed automatically within 5–7 working days after successful cancellation.",
//     },
//     {
//         question: "How to change my account details?",
//         answer:
//             "Go to your Profile section and edit your name, phone number or personal details.",
//     },
//     {
//         question: "My payment failed but money was deducted?",
//         answer:
//             "In most cases, the amount is auto-refunded within 2–3 working days. If not refunded, raise a support ticket.",
//     },
// ];

// export default function HelpPage() {
//     const [openFAQ, setOpenFAQ] = useState<number | null>(null);

//     const toggleFAQ = (index: number) => {
//         setOpenFAQ(openFAQ === index ? null : index);
//     };

//     return (
//         <div className="max-w-3xl mx-auto">

//             {/* Header */}
//             <h2 className="text-2xl font-semibold mb-5 text-gray-800 dark:text-gray-100">
//                 Help & Support
//             </h2>

//             {/* Support Options */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

//                 <div className="p-4 bg-white dark:bg-gray-900 border rounded-xl shadow hover:shadow-md transition">
//                     <div className="flex items-center gap-3">
//                         <Phone className="text-blue-600" />
//                         <h3 className="text-lg font-semibold">Call Support</h3>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
//                         Available 9 AM – 8 PM, all days.
//                     </p>
//                     <a href="tel:+919876543210" className="text-blue-600 text-sm mt-1 inline-block">
//                         +91 98765 43210
//                     </a>
//                 </div>

//                 <div className="p-4 bg-white dark:bg-gray-900 border rounded-xl shadow hover:shadow-md transition">
//                     <div className="flex items-center gap-3">
//                         <Mail className="text-green-600" />
//                         <h3 className="text-lg font-semibold">Email Support</h3>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
//                         Get a reply within 24 hours.
//                     </p>
//                     <a href="mailto:support@ghotulstays.com" className="text-green-600 text-sm mt-1 inline-block">
//                         support@ghotulstays.com
//                     </a>
//                 </div>

//                 <div className="p-4 bg-white dark:bg-gray-900 border rounded-xl shadow hover:shadow-md transition">
//                     <div className="flex items-center gap-3">
//                         <MessageSquare className="text-purple-600" />
//                         <h3 className="text-lg font-semibold">Live Chat</h3>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
//                         Chat with our support team in real-time.
//                     </p>
//                     <button className="text-purple-600 text-sm mt-1">Start Chat</button>
//                 </div>

//                 <div className="p-4 bg-white dark:bg-gray-900 border rounded-xl shadow hover:shadow-md transition">
//                     <div className="flex items-center gap-3">
//                         <HelpCircle className="text-red-600" />
//                         <h3 className="text-lg font-semibold">Raise a Ticket</h3>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
//                         Our team will reach out within 12 hours.
//                     </p>
//                     <a href="#ticket-form" className="text-red-600 text-sm mt-1 inline-block">
//                         Submit Ticket
//                     </a>
//                 </div>

//             </div>

//             {/* FAQ Section */}
//             <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
//                 Frequently Asked Questions
//             </h3>

//             <div className="space-y-3 mb-10">
//                 {faq.map((item, index) => (
//                     <div
//                         key={index}
//                         className="bg-white dark:bg-gray-900 border rounded-xl p-4 shadow cursor-pointer"
//                         onClick={() => toggleFAQ(index)}
//                     >
//                         <div className="flex items-center justify-between">
//                             <h4 className="text-gray-800 dark:text-gray-200 font-medium">
//                                 {item.question}
//                             </h4>
//                             <ChevronDown
//                                 className={`transition-transform ${openFAQ === index ? "rotate-180" : ""
//                                     }`}
//                             />
//                         </div>

//                         {/* Answer */}
//                         {openFAQ === index && (
//                             <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm">
//                                 {item.answer}
//                             </p>
//                         )}
//                     </div>
//                 ))}
//             </div>

//             {/* Raise Ticket Form */}
//             <div
//                 id="ticket-form"
//                 className="bg-white dark:bg-gray-900 border rounded-xl p-6 shadow"
//             >
//                 <h3 className="text-xl font-semibold mb-4">Raise a Support Ticket</h3>

//                 <input
//                     type="text"
//                     placeholder="Your Name"
//                     className="input mb-3"
//                 />

//                 <input
//                     type="email"
//                     placeholder="Your Email"
//                     className="input mb-3"
//                 />

//                 <input
//                     type="text"
//                     placeholder="Booking ID (optional)"
//                     className="input mb-3"
//                 />

//                 <textarea
//                     placeholder="Describe your issue…"
//                     rows={4}
//                     className="input mb-3"
//                 ></textarea>

//                 <button className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
//                     Submit Ticket
//                 </button>
//             </div>
//         </div>
//     );
// }







"use client";

import { useState } from "react";

const faq = [
    {
        question: "How can I cancel my booking?",
        answer:
            "You can cancel your booking under the ‘My Bookings’ section. Cancellation policy depends on the property rules.",
    },
    {
        question: "How do I get a refund?",
        answer:
            "Refunds are processed automatically within 5–7 working days after successful cancellation.",
    },
    {
        question: "How to change my account details?",
        answer:
            "Go to your Profile section and edit your name, phone number or personal details.",
    },
    {
        question: "My payment failed but money was deducted?",
        answer:
            "In most cases, the amount is auto-refunded within 2–3 working days. If not refunded, raise a support ticket.",
    },
];

export default function HelpPage() {
    const [open, setOpen] = useState<number | null>(null);
    return (
        <div className="space-y-6 text-white">
            <h2 className="text-2xl font-semibold">Help & Support</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
                    <h3 className="font-semibold">Call Support</h3>
                    <p className="text-sm">+91 93657 37060 (9am - 8pm)</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-sm">ghotuind@gmail.com</p>
                </div>
            </div>

            <div className="space-y-2 ">
                {faq.map((f, i) => (
                    <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
                        <div className="flex justify-between items-center cursor-pointer" onClick={() => setOpen(open === i ? null : i)}>
                            <div className="font-medium">{f.question}</div>
                            <div>{open === i ? "-" : "+"}</div>
                        </div>
                        {open === i && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{f.answer}</p>}
                    </div>
                ))}
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
                <h3 className="font-semibold mb-2">Raise a Ticket</h3>
                <input className="input mb-2" placeholder="Name" />
                <input className="input mb-2" placeholder="Email" />
                <input className="input mb-2" placeholder="Booking ID (optional)" />
                <textarea className="input mb-2" placeholder="Describe your issue" rows={4}></textarea>
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit Ticket</button>
            </div>
        </div>
    );
}
