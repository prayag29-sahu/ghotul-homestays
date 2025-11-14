/* eslint-disable react/jsx-no-undef */
/* eslint-disable @next/next/no-img-element */
import { FaSearch } from "react-icons/fa";
import Image from "next/image";

export default function Header() {
    return (
        <header className="flex justify-between items-center bg-white shadow-md rounded-xl p-4 -mb-10">
            <div>
                <h2 className="text-lg font-semibold text-gray-800">Welcome, Owner!</h2>
                <p className="text-sm text-gray-500">
                    Monitor your rooms and guest activity
                </p>
            </div>

            <div className="flex items-center gap-4">
                {/* <div className="relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-gray-100 rounded-full pl-10 pr-3 py-2 text-sm outline-none"
                    />
                    <FaSearch className="absolute left-3 top-2.5 text-gray-500" />
                </div> */}
                <Image
                    src="/Images/ghotul-logo.png"
                    alt="Ghotul Logo"
                    width={40}
                    height={40}
                    style={{ height: "auto", width: "auto" }}
                />
            </div>
        </header>
    );
}
