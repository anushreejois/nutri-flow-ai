import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export const generatePlan = async (req: Request, res: Response) => {
  try {
    const { age, weight, height, gender, cyclePhase, activityLevel, goal, dietary } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // --- CONSTRUCTING THE STRICT PROMPT ---
    const prompt = `
      Act as an expert nutritionist and hormonal health coach.
      
      *** CRITICAL DIETARY RULE (MUST FOLLOW) ***
      The user follows a "${dietary}" diet.
      - If "vegetarian": NO meat, NO chicken, NO fish, NO seafood. Eggs and Dairy are OK.
      - If "vegan": NO animal products at all (No dairy, no eggs, no meat, no honey).
      - If "gluten_free": NO wheat, barley, or rye.
      - If "keto": High fat, very low carb.
      - If "none": Balanced omnivorous diet.
      
      *** USER PROFILE ***
      - Gender: ${gender}
      - Age: ${age}
      - Weight: ${weight}kg
      - Height: ${height}cm
      - Activity Level: ${activityLevel}
      - Goal: ${goal}
      ${gender === 'female' ? `- Cycle Phase: ${cyclePhase} (Adjust nutrients for this phase)` : ''}

      *** TASK ***
      Generate a 1-day meal plan (Breakfast, Lunch, Dinner, Snack) and a workout plan.
      
      *** OUTPUT FORMAT (STRICT JSON ONLY) ***
      Respond with ONLY a JSON object. Do not include markdown formatting (like \`\`\`json).
      
      The JSON structure must be:
      {
        "summary": "A 2-sentence summary of why this plan fits their goal and phase.",
        "meals": {
          "breakfast": { "item": "Name of dish", "calories": 400, "benefits": "Why this matches the cycle phase/goal" },
          "lunch": { "item": "Name of dish", "calories": 600, "benefits": "Nutritional benefit" },
          "dinner": { "item": "Name of dish", "calories": 500, "benefits": "Hormone balance benefit" },
          "snack": { "item": "Name of dish", "calories": 200, "benefits": "Energy boost benefit" }
        },
        "workout": {
          "type": "Yoga / HIIT / Strength / Cardio",
          "duration": "30 mins",
          "focus": "Brief description of the workout focus"
        }
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Cleanup JSON formatting just in case Gemini adds markdown
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    res.json(JSON.parse(text));

  } catch (error) {
    console.error("Error generating plan:", error);
    res.status(500).json({ error: "Failed to generate plan" });
  }
};