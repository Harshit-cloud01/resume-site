import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// Resume ka data yahan hardcode kar rahe hain taaki AI ko pata ho tu kaun hai
const resumeContext = {
  basics: {
    name: "Harshit Yadav",
    email: "harshityadav_23cs172@dtu.ac.in",
    phone: "+91 8920942729", // Fixed: Added closing quote here
    education: "B.Tech in Computer Science at Delhi Technological University (DTU) (2023-2027).",
    summary: "Full Stack Developer looking for internships. Strong in Next.js, React, and Backend systems."
  },
  skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "C++", "Data Structures"],
  projects: [
    { title: "Portfolio Website", desc: "Built with Next.js 14, Framer Motion, and Google Gemini AI." },
    { title: "Shorts.ai", desc: "Automated video repurposing SaaS using FFmpeg and AI to create viral shorts." }
  ],
  achievements: ["Solved 500+ LeetCode problems", "Winner of Smart India Hackathon (Internal)"]
};

export async function POST(req: Request) {
  try {
    // Frontend se user ka message aayega
    const { messages } = await req.json();

    // AI ko bol rahe hain ki answer de
    const result = await streamText({
      model: google('models/gemini-1.5-flash'), // Google ka fast model
      system: `You are an AI Assistant for Harshit Yadav's portfolio.
      
      Here is his Resume Data:
      ${JSON.stringify(resumeContext)}

      Rules:
      1. Answer strictly based on Harshit's resume.
      2. Be friendly and professional.
      3. Keep answers concise (under 2-3 sentences).
      4. If asked about contact, provide his email.
      5. Do NOT make up fake information.`,
      messages,
    });

    // Jawab wapas bhej rahe hain
  return result.toTextStreamResponse();
  } catch (error) {
    console.error("AI Error:", error);
    return new Response("Error processing request", { status: 500 });
  }
}