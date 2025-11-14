"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

type UTM = {
    utm_source?: string | null;
    utm_medium?: string | null;
    utm_campaign?: string | null;
    utm_keyword?: string | null;
};

export default function UTMWrapper({ onUTM }: { onUTM: (u: UTM) => void }) {
    const params = useSearchParams();

    useEffect(() => {
        // Read params
        const utm: UTM = {
            utm_source: params.get("utm_source") || null,
            utm_medium: params.get("utm_medium") || null,
            utm_campaign: params.get("utm_campaign") || null,
            utm_keyword: params.get("utm_keyword") || null,
        };

        // If any UTM present, persist to sessionStorage and call parent
        const hasAny = Object.values(utm).some((v) => v);
        if (hasAny) {
            try {
                sessionStorage.setItem("ghotul_utms", JSON.stringify(utm));
            } catch (e) { }
            onUTM(utm);
            return;
        }

        // fallback: if none in URL, try sessionStorage (user navigated within site)
        try {
            const s = sessionStorage.getItem("ghotul_utms");
            if (s) {
                const parsed: UTM = JSON.parse(s);
                onUTM(parsed);
            }
        } catch (e) { }
    }, [params, onUTM]);

    return null;
}
