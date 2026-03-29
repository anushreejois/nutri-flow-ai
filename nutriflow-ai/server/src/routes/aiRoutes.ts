import express from 'express';
import { generatePlan } from '../services/gemini'; 
import Plan from '../models/Plan';

const router = express.Router();

router.post('/generate-plan', async (req, res) => {
  try {
    const { userId, ...formData } = req.body;

    // 1. Call the new Groq-powered service
    // Note: We pass req.body directly because our new service handles the destructuring
    const aiRawText = await generatePlan(req.body);

    // 2. Parse the JSON (No cleaning needed with Groq's JSON mode!)
    if (!aiRawText) {
      return res.status(500).json({ error: "Failed to generate plan" });
    }
    const aiJson = JSON.parse(aiRawText);

    // 3. Save to Database if userId exists
    if (userId) {
      await Plan.create({
        userId,
        formData,
        aiResponse: aiRawText // Storing the raw JSON string
      });
      console.log("✅ Plan saved to history via Groq");
    }

    // 4. Send back to Frontend
    res.json(aiJson);

  } catch (error: any) {
    console.error("AI Route Error:", error.message);
    res.status(500).json({ error: "Failed to generate or save plan" });
  }
});

// History Route
router.get('/history/:userId', async (req, res) => {
  try {
    const plans = await Plan.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});
// Add this to aiRoutes.ts
router.post('/adjust-plan', async (req, res) => {
  try {
    const { currentPlan, adjustmentRequest } = req.body;

    const prompt = `
      The user has the following nutrition plan:
      ${JSON.stringify(currentPlan)}

      They want to make this adjustment: "${adjustmentRequest}"

      Please provide an UPDATED version of the plan in the exact same JSON format. 
      Only change what is necessary to accommodate the request.
    `;

    const updatedRawText = await generatePlan(prompt); // Reusing your existing Groq service
    
    if (!updatedRawText) {
      return res.status(500).json({ error: "Failed to adjust plan" });
    }
    const updatedJson = JSON.parse(updatedRawText);

    res.json(updatedJson);
  } catch (error: any) {
    console.error("Adjustment Error:", error.message);
    res.status(500).json({ error: "Failed to adjust plan" });
  }
});

export default router;