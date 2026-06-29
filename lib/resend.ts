const RESEND_API_KEY = process.env.RESEND_API_KEY!;

type EmailType = "interview" | "password-reset" | "welcome";

const FROM_MAP: Record<EmailType, string> = {
    "interview":      process.env.RESEND_FROM_INTERVIEW      || "HireBot <interviews@hirebot.ai>",
    "password-reset": process.env.RESEND_FROM_PASSWORD_RESET || "HireBot <no-reply@hirebot.ai>",
    "welcome":        process.env.RESEND_FROM_WELCOME        || "HireBot <hello@hirebot.ai>",
};

export async function sendEmail({
    to,
    subject,
    html,
    type = "welcome",
}: {
    to: string;
    subject: string;
    html: string;
    type?: EmailType;
}): Promise<void> {
    const from = FROM_MAP[type];
    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ from, to, subject, html }),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || `Resend API error: ${res.status}`);
    }
}