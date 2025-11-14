/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function UTMWrapper({ setForm }: { setForm: any }) {
    const searchParams = useSearchParams();

    useEffect(() => {
        const utm_source = searchParams.get("utm_source") || "";
        const utm_medium = searchParams.get("utm_medium") || "";
        const utm_campaign = searchParams.get("utm_campaign") || "";
        const utm_keyword = searchParams.get("utm_keyword") || "";

        setForm((prev: any) => ({
            ...prev,
            utm_source,
            utm_medium,
            utm_campaign,
            utm_keyword,
        }));
    }, [searchParams, setForm]);

    return null;
}
