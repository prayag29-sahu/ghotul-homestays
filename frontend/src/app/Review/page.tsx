/* eslint-disable react-hooks/rules-of-hooks */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { FaStar } from "react-icons/fa";
// import Link from "next/link";
// import Image from "next/image";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";

// import Taj from "../../../public/Images/Blog/Cover.png";

// interface Review {
//     name: string;
//     rating: number;
//     text: string;
//     date: string;
//     image: string;
// }

// const ReviewComponent: React.FC = () => {
//     const [name, setName] = useState("");
//     const [rating, setRating] = useState(0);
//     const [hover, setHover] = useState(0);
//     const [text, setText] = useState("");
//     const [image, setImage] = useState("");

//     const [reviews, setReviews] = useState<Review[]>([]);
//     const [loading, setLoading] = useState(true);

//     const swiperRef = useRef<unknown>(null);

//     useEffect(() => {
//         fetch("/api/reviews")
//             .then(res => res.json())
//             .then(data => {
//                 if (data.success) setReviews(data.reviews);
//             })
//             .finally(() => setLoading(false));
//     }, []);

//     const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//         if (e.target.files && e.target.files[0]) {
//             const fileReader = new FileReader();
//             fileReader.onload = () => setImage(fileReader.result as string);
//             fileReader.readAsDataURL(e.target.files[0]);
//         }
//     };

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!name.trim() || rating === 0 || !text.trim()) return alert("Please fill all fields");

//         const newReview = { name, rating, text, image };

//         const res = await fetch("/api/reviews", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(newReview)
//         });
//         const data = await res.json();
//         if (data.success) {
//             setReviews([data.review, ...reviews]);
//             setName(""); setRating(0); setText(""); setImage("");
//         } else {
//             alert("Failed to submit review");
//         }
//     };

//     const averageRating = 
//         reviews.length > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length : 0;

//     return (
//         <>
// <div
//     className="relative flex items-center justify-center h-[300px] sm:h-[400px] md:h-[500px] bg-cover bg-center"
//     style={{ backgroundImage: `url(${Taj.src})` }}
// >
//     <div className="absolute inset-0 bg-black/40"></div>

//     {/* <div className="absolute inset-0 flex flex-col justify-end sm:px-10 ">

//         <div className="flex ml-20 items-center gap-4 mb-0 pb-5">
//             <span className="block mb-12 w-10 sm:w-16 md:w-20 h-[2px] bg-white"></span>
//             <h1 className="text-xl sm:text-1xl cinzel-text md:text-2xl lg:text-3xl text-white leading-snug">
//                 🧑‍🤝‍🧑 Our Guests & Reviews <br />  “See the experiences and feedback from travelers who stayed with us.✨”
//             </h1>



//             <div className=" ml-auto w-fit px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-lg sm:text-xl">
//                 <Link href="/" className="text-gray-700 hover:text-white">
//                     Home
//                 </Link>{" "}
//                 &nbsp;/&nbsp;
//                 <span className="brown-text">Review</span>
//             </div>
//         </div>
//     </div> */}
// </div>
//             <div className="p-6 max-w-6xl mx-auto">
//                 <div className="text-center mb-12">
//                     <span className="brown-bg rounded-full px-5 py-2 text-sm uppercase tracking-wider">Customer Reviews</span>
//                     <h2 className="text-3xl sm:text-5xl font-bold mt-4">Hear What Our Guests Say!</h2>
//                     <p className="mt-3 text-2xl text-gray-500">
//                         Average Rating: <span className="font-semibold">
//                             {/* {averageRating.toFixed(1)} */} 4.9
//                             </span> ⭐
//                     </p>
//                 </div>

//                 <Swiper modules={[Navigation]} spaceBetween={30} slidesPerView={1} loop navigation>
//                     {reviews.map((r, idx) => (
//                         <SwiperSlide key={idx}>
//                             <div className="flex flex-col items-center text-center justify-center px-6 py-10 bg-white rounded-2xl shadow-lg h-[450px]">
//                                 <Image src={r.image || "/default-avatar.png"} alt={r.name} width={80} height={80} className="rounded-full object-cover border-4 border-orange-400 shadow-md" />
//                                 <div className="text-[#ecb934] text-4xl my-4">❝</div>
//                                 <p className="text-gray-600 text-base italic max-w-2xl">{r.text}</p>
//                                 <div className="mt-4">
//                                     <h4 className="font-bold text-lg text-[#1d2b3a]">{r.name}</h4>
//                                     <span className="text-sm uppercase tracking-wide text-gray-400">{r.date}</span>
//                                     <div className="flex justify-center mt-2">
//                                         {[...Array(5)].map((_, i) => (
//                                             <FaStar key={i} size={18} className={i < r.rating ? "text-yellow-500" : "text-gray-300"} />
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         </SwiperSlide>
//                     ))}
//                 </Swiper>

//                 <div className="mt-12 p-6 border rounded-lg bg-gray-50 shadow-md">
//                     <h5 className="font-semibold text-xl mb-4">Write a Review</h5>
//                     <form onSubmit={handleSubmit} className="space-y-4">
//                         <input type="text" placeholder="Your Name" className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-orange-400" value={name} onChange={(e) => setName(e.target.value)} />
//                         <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full border p-2 rounded bg-white" />
//                         <div className="flex justify-center">
//                             {[...Array(5)].map((_, i) => {
//                                 const starValue = i + 1;
//                                 return <FaStar key={i} size={28} onClick={() => setRating(starValue)} onMouseEnter={() => setHover(starValue)} onMouseLeave={() => setHover(0)} className={`cursor-pointer ${starValue <= (hover || rating) ? "text-yellow-500" : "text-gray-300"}`} />;
//                             })}
//                         </div>
//                         <textarea placeholder="Write your review..." className="w-full border p-3 rounded h-28 focus:outline-none focus:ring-2 focus:ring-orange-400" value={text} onChange={(e) => setText(e.target.value)} />
//                         <button aria-label="submit review" type="submit" className="w-full brown-bg hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition">Submit Review</button>
//                     </form>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default ReviewComponent;











'use client';

import React, { useState } from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import Taj from "../../../public/Images/Blog/Cover.png";

interface Review {
    name: string;
    rating: number;
    text: string;
    date: string;
    image?: string;
}

const initialReviews: Review[] = [
    {
        name: "Aniket Sharma",
        rating: 5,
        text: "I had a wonderful stay at this homestay in Guwahati. The hosts were extremely warm, friendly and welcoming and went out of their way to make me feel at home. The rooms were clean, comfortable, and well-maintained...",
        date: "2 weeks ago",
        image: "/Images/rev1.png",
    },
    {
        name: "Ankit Garg",
        rating: 4,
        text: "Good hostel. Very good common area. The staff is very friendly. We gathered here for Ziro Music Festival group trip...",
        date: "2 weeks ago",
        image: "/Images/rev1.png",
    },
    {
        name: "Iysha Mehareen",
        rating: 5,
        text: "Stayed here for a day and honestly had the nicest time! The staff were so warm and helpful – they made me feel really comfortable...",
        date: "2 weeks ago",
        image: "/Images/rev1.png",
    },
    {
        name: "Mazin Aman",
        rating: 5,
        text: "Stayed at Ghotul Hostel in Guwahati and honestly loved the vibe. We checked in pretty late and it was super smooth, no hassle at all...",
        date: "2 weeks ago",
        image: "/Images/rev1.png",
    },
    {
        name: "Bibek Sharma",
        rating: 5,
        text: "I recently stayed at Ghotul Hostel & Homestay in a 6-bedded dormitory, and it was a truly wonderful experience...",
        date: "a month ago",
        image: "/Images/rev1.png",
    },
    {
        name: "Vishwanath Dey",
        rating: 5,
        text: "I recently had the opportunity to stay at Ghotul Hostel, and it was a truly memorable experience...",
        date: "3 months ago",
        image: "/Images/rev1.png",
    },
];
const ReviewSection: React.FC = () => {
    const [reviews] = useState<Review[]>(initialReviews);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null); // track which review is expanded

    const averageRating =
        reviews.length
            ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
            : 0;

    const toggleExpand = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index); // toggle
    };

    return (
        <section className="w-full">
            {/* Banner */}
            <div
                className="relative flex items-center justify-center h-[300px] sm:h-[400px] md:h-[500px] bg-cover bg-center"
                style={{ backgroundImage: `url(${Taj.src})` }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Reviews Section */}
            <div className="max-w-6xl mx-auto px-4 py-12 space-y-6">
                <div className="text-center mb-6">
                    <span className="brown-bg rounded-full px-5 py-2 text-sm uppercase tracking-wider">
                        Customer Reviews
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mt-4">
                        Hear What Our Guests Say!
                    </h2>
                    <p className="mt-2 text-xl sm:text-2xl text-gray-500">
                        Average Rating:{" "}
                        <span className="font-semibold">{averageRating.toFixed(1)}</span>{" "}
                        ⭐
                    </p>
                </div>

                {/* Review Cards */}
                {reviews.map((r, idx) => {
                    const isExpanded = expandedIndex === idx;
                    return (
                        <div
                            key={idx}
                            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow hover:shadow-md transition cursor-pointer"
                            onClick={() => toggleExpand(idx)}
                        >
                            {r.image && (
                                <Image
                                    src={r.image}
                                    alt="img"
                                    width={80}
                                    height={80}
                                    className="rounded-full object-cover border-2 border-orange-400"
                                />
                            )}
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-semibold text-lg text-[#1d2b3a]">{r.name}</h4>
                                    <span className="text-sm text-gray-400">{r.date}</span>
                                </div>
                                <div className="flex mt-1">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            size={16}
                                            className={i < r.rating ? "text-yellow-500" : "text-gray-300"}
                                        />
                                    ))}
                                </div>
                                <p className="mt-2 text-gray-600">
                                    {isExpanded ? r.text : r.text.split(" ").slice(0, 15).join(" ") + "..."}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default ReviewSection;
