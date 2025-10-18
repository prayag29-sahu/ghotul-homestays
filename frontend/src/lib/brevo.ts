/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

const BREVO_API_BASE = "https://api.brevo.com/v3";

async function makeBrevoRequest(path: string, data: object) {
    try {
        const response = await axios.post(`${BREVO_API_BASE}${path}`, data, {
            headers: {
                "api-key": process.env.BREVO_API_KEY!,
                "Content-Type": "application/json",
                Accept: "application/json",
            },
        });
        return {
            status: response.status,
            statusText: response.statusText,
            data: response.data,
        };
    } catch (error: any) {
        console.error("Brevo request failed:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || error.message);
    }
}

export async function sendEmail(
    toEmail: string,
    toName: string,
    subject: string,
    htmlContent: string
) {
    const data = {
        sender: {
            name: process.env.FROM_NAME!,
            email: process.env.FROM_EMAIL!,
        },
        to: [{ email: toEmail, name: toName }],
        subject,
        htmlContent,
    };

    return await makeBrevoRequest("/smtp/email", data);
}
