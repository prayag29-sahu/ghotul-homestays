
// "use client";
// import React from "react";
// import Link from "next/link";

// const FAQ = () => {
//     return (
//         <div className="min-h-screen bg-[#f5f0ea] text-gray-800">
//             {/* ✅ Banner Section */}
//             <div
//                 className="relative flex items-center justify-center h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] bg-cover bg-center"
//                 style={{
//                     backgroundImage: `url("/Images/Home/Footer/7.png")`, // public folder ke andar ka path
//                 }}
//             >

//             {/* Overlay */}
//             <div className="absolute inset-0 bg-black/50"></div>

//             {/* Content Wrapper */}
//             <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-8 md:px-16 pb-8 sm:pb-12 md:pb-16">
//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
//                     {/* Left - Heading with line */}
//                     <div className="flex items-center gap-3 sm:gap-4">
//                         <span className="hidden sm:block w-10 sm:w-14 md:w-20 h-[2px] bg-white"></span>
//                         <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-white font-semibold leading-snug cinzel-text">
//                             🙋 FAQs <br className="block sm:hidden" />
//                             <span className="text-sm sm:text-base md:text-3xl font-normal text-gray-200">
//                                 General inquiries, policies, and travel tips.
//                             </span>
//                         </h1>
//                     </div>

//                     {/* Right - Navigation Link */}
//                     <div className="light-brown-bg w-fit px-4 sm:px-6 py-2 rounded-lg shadow text-sm sm:text-base md:text-lg font-medium text-gray-900">
//                         <Link href="/" className="text-gray-700 hover:text-white transition-colors">
//                             Home
//                         </Link>
//                         &nbsp;/&nbsp;
//                         <span className="brown-text font-semibold">FAQ</span>
//                     </div>
//                 </div>
//             </div>
//         </div>

//             {/* ✅ FAQ Section */ }
//     <section className="max-w-5xl mx-auto py-12 px-4 sm:px-8">
//         <h2 className="text-3xl font-bold text-[#9e5729] mb-8 text-center">
//             General
//         </h2>

//         <div className="space-y-5">
//             {/* General */}
//             <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
//                 <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
//                     Q. What is Ghotul?
//                 </summary>
//                 <p className="mt-2">
//                     Ghotul is a backpacker hostel, homestay, and hangout zone in Guwahati. We’re more than just a stay — it’s a
//                     community space to meet people, share stories, enjoy music, food, and the earthy vibe of the Northeast.
//                 </p>
//             </details>

//             <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
//                 <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
//                     Q. Where is Ghotul located?
//                 </summary>
//                 <p className="mt-2">
//                     We are at 6A, Alokpurpath, Manik Nagar, Sundarpur, Guwahati – 781005, just 500 meters (5–7 min walk)
//                     from Apollo Hospital (Zoo Road).
//                 </p>
//             </details>

//             <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
//                 <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
//                     Q. Who usually stays at Ghotul?
//                 </summary>
//                 <p className="mt-2">
//                     We host solo travelers, backpackers, groups of friends, couples, and working professionals. Locals also
//                     drop by for events, food, or to hang out.
//                 </p>
//             </details>

//             {/* Booking Section */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Booking & Check-in/Check-out
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. How do I book a stay at Ghotul?</summary>
//                 <p>
//                     You can book directly through our website, via Agoda/Booking.com/Hostelworld, or call/WhatsApp us at
//                     +91-9365737060.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. What are the check-in and check-out timings?</summary>
//                 <p>Check-in: 1:00 PM onwards | Check-out: 11:00 AM</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Can I request early check-in or late check-out?</summary>
//                 <p>Yes, subject to availability. Extra charges may apply.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Do you accept walk-in guests?</summary>
//                 <p>
//                     Yes, but during peak season (Sept–Dec & Mar–May), we recommend advance booking.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. What is your cancellation policy?</summary>
//                 <p>
//                     Free cancellation up to 48 hours before check-in. Cancellations within 48 hours or no-shows are
//                     non-refundable.
//                 </p>
//             </details>

//             {/* Rooms & Facilities */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Rooms & Facilities
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. What types of dormitories do you have?</summary>
//                 <p>
//                     10-bed Mixed Dormitory, 8-bed Mixed Dormitory, 6-bed Mixed Dormitory.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. What types of private rooms do you offer?</summary>
//                 <p>
//                     Standard AC Room: Queen-size bed, attached washroom. Suite: Spacious room with balcony, AC, dining +
//                     sitting area, and attached washroom.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. What facilities are included for all guests?</summary>
//                 <p>
//                     Free Wi-Fi, Parking space, Shared kitchen & fridge, Common lounge with board games, carrom, cards,
//                     In-house café.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Do you have paid facilities?</summary>
//                 <p>
//                     Laundry: ₹100 per wash (up to 12 clothes), Lockers: ₹50 per day, Towels: ₹50 per day, Luggage storage:
//                     ₹100 per day.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. What are your AC usage rules?</summary>
//                 <p>
//                     Dormitories: 8:00 PM – 10:00 AM | Common Area: 12:00 PM – 10:00 PM
//                 </p>
//             </details>

//             {/* Safety & Security */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Safety & Security
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. How safe is Ghotul for solo travelers, especially women?</summary>
//                 <p>
//                     Ghotul is community-driven with respectful guests and supportive staff. We have CCTV security cameras
//                     installed all around the property, lockers, and quiet hours for extra peace of mind.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Is there a locker or storage facility?</summary>
//                 <p>Yes, lockers are available as a paid service (₹50/day).</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Do you have a curfew?</summary>
//                 <p>No strict curfew, but quiet hours begin at 10:00 PM so everyone can rest peacefully.</p>
//             </details>

//             {/* Food & Hangout Zone */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Food & Hangout Zone
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. Do you serve food?</summary>
//                 <p>
//                     Yes, our in-house café serves dum tea, milkshakes, coolers, Maggi, and ready-to-fry snacks.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Can I bring my own food?</summary>
//                 <p>Yes, outside food is allowed.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Do you have vegetarian/vegan options?</summary>
//                 <p>Yes, please let us know your preference.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. What activities happen in the lounge/hangout zone?</summary>
//                 <p>
//                     Community dinners, game nights, music jams, storytelling, and casual meetups.
//                 </p>
//             </details>

//             {/* Payments */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Payments
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. What payment methods do you accept?</summary>
//                 <p>Cash, UPI, bank transfer, and digital wallets.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Do you require advance payments?</summary>
//                 <p>Yes, during peak seasons we may ask for advance to confirm bookings.</p>
//             </details>

//             {/* Experiences & Travel Help */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Experiences & Travel Help
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. Do you organize tours or treks?</summary>
//                 <p>
//                     Yes, we can connect you with local guides for treks, cultural walks, and trips.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Can you arrange bike/car rentals?</summary>
//                 <p>Yes, we can help with rentals and local transport.</p>
//             </details>

//             {/* Policies */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Policies
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. Is smoking allowed?</summary>
//                 <p>Only in designated outdoor areas.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Is alcohol allowed?</summary>
//                 <p>
//                     Alcohol is not allowed in dormitories and common areas. Guests in private rooms may check with staff.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Are pets allowed?</summary>
//                 <p>No, pets are not allowed.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. Do you have noise rules?</summary>
//                 <p>Yes, quiet hours start from 10:00 PM onwards.</p>
//             </details>

//             {/* Directions */}
//             <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
//                 Directions – How to Reach Ghotul
//             </h2>

//             <details className="faq-box">
//                 <summary>Q. From Guwahati Airport (LGBI)?</summary>
//                 <p>
//                     Approx. 35–40 mins (25 km). Take an Uber/Ola, airport taxi, or shared cab to Sundarpur (Manik Nagar).
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. From Guwahati Railway Station (Paltan Bazar)?</summary>
//                 <p>
//                     Approx. 8 km (20–25 mins). Autos, Ola/Uber, or taxis are available.
//                 </p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. From Kamakhya Railway Station?</summary>
//                 <p>Approx. 14 km (35 mins). Uber/Ola or taxi recommended.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. From ISBT (Khanapara)?</summary>
//                 <p>Approx. 7 km (15–20 mins). Autos and cabs available.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. From Pan Bazar Bus Stop?</summary>
//                 <p>Approx. 7–8 km (20 mins). Auto-rickshaw, Uber/Ola, or taxi.</p>
//             </details>

//             <details className="faq-box">
//                 <summary>Q. From Apollo Hospital (Zoo Road)?</summary>
//                 <p>We are just 500 meters away — a 5–7 min walk.</p>
//             </details>
//         </div>
//     </section>

//     {/* Custom Tailwind Styles for details */ }
//     <style jsx>{`
//         .faq-box {
//           @apply bg-white border border-gray-300 rounded-xl p-4 shadow-sm transition hover:shadow-md;
//         }
//         summary {
//           @apply cursor-pointer text-lg font-semibold text-[#9e5729];
//         }
//         p {
//           @apply mt-2 text-gray-700 leading-relaxed;
//         }
//       `}</style>
//         </div >
//     );
// };

// export default FAQ;



"use client";
import React from "react";
// import Link from "next/link";
import Taj from "../../../public/Images/Home/Footer/7.png";
import Image from "next/image";

const FAQ = () => {
    return (
        <div id="top" className="min-h-screen bg-[#f5f0ea] text-gray-800">
            {/* ✅ Banner Section */}
            <div
                className="relative flex items-center justify-center h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] "

            >
                <Image
                    src={Taj}          // import Taj from ".../s1.png"
                    alt="Banner"
                    fill                // Makes image cover parent div
                    className="object-cover object-center"
                    priority            // Optional: high-priority image for fast loading
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Content Wrapper */}
                {/* <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-8 md:px-16 pb-8 sm:pb-12 md:pb-16">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <span className="hidden sm:block w-10 sm:w-14 md:w-20 h-[2px] bg-white"></span>
                            <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-white font-semibold leading-snug cinzel-text">
                                🙋 FAQs <br className="block sm:hidden" />
                                <span className="text-sm sm:text-base md:text-3xl font-normal text-gray-200">
                                    General inquiries, policies, and travel tips.
                                </span>
                            </h1>
                        </div>

                        <div className="light-brown-bg w-fit px-4 sm:px-6 py-2 rounded-lg shadow text-sm sm:text-base md:text-lg font-medium text-gray-900">
                            <Link href="/" className="text-gray-700 hover:text-white transition-colors">
                                Home
                            </Link>
                            &nbsp;/&nbsp;
                            <span className="brown-text font-semibold">FAQ</span>
                        </div>
                    </div>
                </div> */}
            </div>

            {/* ✅ FAQ Section */}
            <section className="max-w-5xl mx-auto py-12 px-4 sm:px-8">
                <h2 className="text-3xl font-bold text-[#9e5729] mb-8 text-center">
                    General
                </h2>

                <div className="space-y-5">
                    {/* General */}
                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What is Ghotul?
                        </summary>
                        <p className="mt-2">
                            Ghotul is a backpacker hostel, homestay, and hangout zone in Guwahati. We’re more than just a stay — it’s a
                            community space to meet people, share stories, enjoy music, food, and the earthy vibe of the Northeast.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Where is Ghotul located?
                        </summary>
                        <p className="mt-2">
                            We are at 6A, Alokpurpath, Manik Nagar, Sundarpur, Guwahati – 781005, just 500 meters (5–7 min walk)
                            from Apollo Hospital (Zoo Road).
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Who usually stays at Ghotul?
                        </summary>
                        <p className="mt-2">
                            We host solo travelers, backpackers, groups of friends, couples, and working professionals. Locals also
                            drop by for events, food, or to hang out.
                        </p>
                    </details>

                    {/* Booking Section */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Booking & Check-in/Check-out
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. How do I book a stay at Ghotul?</summary>
                        <p>
                            You can book directly through our website, via Agoda/Booking.com/Hostelworld, or call/WhatsApp us at
                            +91-9365737060.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What are the check-in and check-out timings?</summary>
                        <p>Check-in: 1:00 PM onwards | Check-out: 11:00 AM</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Can I request early check-in or late check-out?</summary>
                        <p>Yes, subject to availability. Extra charges may apply.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you accept walk-in guests?</summary>
                        <p>
                            Yes, but during peak season (Sept–Dec & Mar–May), we recommend advance booking.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What is your cancellation policy?</summary>
                        <p>
                            Free cancellation up to 48 hours before check-in. Cancellations within 48 hours or no-shows are
                            non-refundable.
                        </p>
                    </details>

                    {/* Rooms & Facilities */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Rooms & Facilities
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What types of dormitories do you have?</summary>
                        <p>
                            10-bed Mixed Dormitory, 8-bed Mixed Dormitory, 6-bed Mixed Dormitory.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What types of private rooms do you offer?</summary>
                        <p>
                            Standard AC Room: Queen-size bed, attached washroom. Suite: Spacious room with balcony, AC, dining +
                            sitting area, and attached washroom.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What facilities are included for all guests?</summary>
                        <p>
                            Free Wi-Fi, Parking space, Shared kitchen & fridge, Common lounge with board games, carrom, cards,
                            In-house café.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you have paid facilities?</summary>
                        <p>
                            Laundry: ₹100 per wash (up to 12 clothes), Lockers: ₹50 per day, Towels: ₹50 per day, Luggage storage:
                            ₹100 per day.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What are your AC usage rules?</summary>
                        <p>
                            Dormitories: 8:00 PM – 10:00 AM | Common Area: 12:00 PM – 10:00 PM
                        </p>
                    </details>

                    {/* Safety & Security */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Safety & Security
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. How safe is Ghotul for solo travelers, especially women?</summary>
                        <p>
                            Ghotul is community-driven with respectful guests and supportive staff. We have CCTV security cameras
                            installed all around the property, lockers, and quiet hours for extra peace of mind.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Is there a locker or storage facility?</summary>
                        <p>Yes, lockers are available as a paid service (₹50/day).</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you have a curfew?</summary>
                        <p>No strict curfew, but quiet hours begin at 10:00 PM so everyone can rest peacefully.</p>
                    </details>

                    {/* Food & Hangout Zone */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Food & Hangout Zone
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you serve food?</summary>
                        <p>
                            Yes, our in-house café serves dum tea, milkshakes, coolers, Maggi, and ready-to-fry snacks.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Can I bring my own food?</summary>
                        <p>Yes, outside food is allowed.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you have vegetarian/vegan options?</summary>
                        <p>Yes, please let us know your preference.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What activities happen in the lounge/hangout zone?</summary>
                        <p>
                            Community dinners, game nights, music jams, storytelling, and casual meetups.
                        </p>
                    </details>

                    {/* Payments */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Payments
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. What payment methods do you accept?</summary>
                        <p>Cash, UPI, bank transfer, and digital wallets.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you require advance payments?</summary>
                        <p>Yes, during peak seasons we may ask for advance to confirm bookings.</p>
                    </details>

                    {/* Experiences & Travel Help */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Experiences & Travel Help
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you organize tours or treks?</summary>
                        <p>
                            Yes, we can connect you with local guides for treks, cultural walks, and trips.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Can you arrange bike/car rentals?</summary>
                        <p>Yes, we can help with rentals and local transport.</p>
                    </details>

                    {/* Policies */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Policies
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Is smoking allowed?</summary>
                        <p>Only in designated outdoor areas.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Is alcohol allowed?</summary>
                        <p>
                            Alcohol is not allowed in dormitories and common areas. Guests in private rooms may check with staff.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Are pets allowed?</summary>
                        <p>No, pets are not allowed.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. Do you have noise rules?</summary>
                        <p>Yes, quiet hours start from 10:00 PM onwards.</p>
                    </details>

                    {/* Directions */}
                    <h2 className="text-3xl font-bold text-[#9e5729] mt-12 mb-8 text-center">
                        Directions – How to Reach Ghotul
                    </h2>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. From Guwahati Airport (LGBI)?</summary>
                        <p>
                            Approx. 35–40 mins (25 km). Take an Uber/Ola, airport taxi, or shared cab to Sundarpur (Manik Nagar).
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. From Guwahati Railway Station (Paltan Bazar)?</summary>
                        <p>
                            Approx. 8 km (20–25 mins). Autos, Ola/Uber, or taxis are available.
                        </p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. From Kamakhya Railway Station?</summary>
                        <p>Approx. 14 km (35 mins). Uber/Ola or taxi recommended.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. From ISBT (Khanapara)?</summary>
                        <p>Approx. 7 km (15–20 mins). Autos and cabs available.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. From Pan Bazar Bus Stop?</summary>
                        <p>Approx. 7–8 km (20 mins). Auto-rickshaw, Uber/Ola, or taxi.</p>
                    </details>

                    <details className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm">
                        <summary className="cursor-pointer text-lg font-semibold text-[#9e5729]">
                            Q. From Apollo Hospital (Zoo Road)?</summary>
                        <p>We are just 500 meters away — a 5–7 min walk.</p>
                    </details>
                </div>
            </section>

            {/* Custom Tailwind Styles for details */}
            <style jsx>{`
        .faq-box {
          @apply bg-white border border-gray-300 rounded-xl p-4 shadow-sm transition hover:shadow-md;
        }
        summary {
          @apply cursor-pointer text-lg font-semibold text-[#9e5729];
        }
        p {
          @apply mt-2 text-gray-700 leading-relaxed;
        }
      `}</style>
        </div >
    );
};

export default FAQ;

