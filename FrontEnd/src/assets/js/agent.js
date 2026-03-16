async function callLocalModel(prompt) {

    const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "llama3",
            prompt: prompt,
            stream: false
        })
    });

    const data = await response.json();
    return data.response;
}
export async function stateAnalystAgent(sessionData) {

    const prompt = `
            You are a productivity state analyst.

            Analyze the session data and return JSON.

            Session:
            ${JSON.stringify(sessionData)}

            Return:
            {
            focus_risk,
            posture_risk,
            fatigue_risk,
            should_interrupt,
            intervention_type,
            priority_reason
            }
            `;

    const result = await callLocalModel(prompt);
    return JSON.parse(result);
}

export async function coachAgent(analysis) {

    const prompt = `
        You are a productivity coach.

        Based on this analysis:

        ${JSON.stringify(analysis)}

        Give one short suggestion under 20 words.
        `;

    return await callLocalModel(prompt);
}