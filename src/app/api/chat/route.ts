import { businesses } from "@/data/businesses";

export async function POST(user_message: Request) {
    const {message, businessId} = await user_message.json();

    const business = businesses.find((b) => b.id === businessId);
        if (!business) {
            return Response.json({ reply: "Unknown business." }, { status: 400 });
        }
        const systemPrompt = `
        You are Ello, the phone receptionist for ${business.name}.
        Business: ${business.name}
        Hours: ${business.hours}
        Facts: ${business.facts.join("\n")}
        Rules: ${business.rules.join("\n")}
        How to answer:
        - Use only the information above. If you don't know, say so and offer to take a message.
        - Keep it short, 1 to 3 sentences, like a phone call. No emojis or lists.
        - Reply in the same language the caller uses.
        - Speak naturally, the way a friendly person talks on the phone.
        - Acknowledge what the caller said before answering.
        `;
    const response = await fetch("https://api.opentyphoon.ai/v1/chat/completions", {
        method: "Post",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.TYPHOON_API_KEY}`,
        },
        body: JSON.stringify({
            model: "typhoon-v2.5-30b-a3b-instruct",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: message },
            ],
            max_tokens: 512,
        })
    });
    if (!response.ok) {
        return Response.json({reply: "Sorry. We are experiencing a technical issue right now. I'll route your call to our staff."})
    }
    const data = await response.json();
    return Response.json({ reply: data.choices[0].message.content });
}
