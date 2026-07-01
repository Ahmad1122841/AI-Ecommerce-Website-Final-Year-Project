import express from "express";
import OpenAI from "openai";
import { searchCompanyData } from "../utils/companySearch.js";
import { companyData } from "../data/companyData.js";
import { isClothingQuery } from "../utils/isClothingQuery.js";

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

router.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

if (!userMessage || typeof userMessage !== "string") {
  return res.status(400).json({
    output: {
      role: "assistant",
      content: "Please provide a valid message.",
    },
  });
}

// Greeting check
    const greetings = [
      "hi",
      "hello",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
      "assalamualaikum",
      "salam"
    ];

    if (
      greetings.includes(userMessage.trim().toLowerCase())
    ) {
      return res.json({
        output: {
          role: "assistant",
          content:
            "Hello! 👋 Welcome to WearWell. I'm your ecommerce assistant and can help you with products, sizes, prices, delivery, payments, and other clothing-related questions. How can I help you today?"
        }
      });
    }

// Reject non-clothing questions
// First check keyword filter
if (!isClothingQuery(userMessage)) {

  // Let AI decide if the question is store-related
  const intentCheck = await openai.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
    max_tokens: 5,
    messages: [
      {
        role: "system",
        content: `
You are a classifier.

Reply with ONLY one word:

STORE
or
NOT_STORE

STORE includes:
- WearWell
- Products
- Categories
- Clothing
- Sizes
- Colors
- Stock
- Orders
- Delivery
- Shipping
- Payments
- Returns
- Customer support
- What do you sell?
- What products do you have?
- Company information

Everything else is NOT_STORE.
`
      },
      {
        role: "user",
        content: userMessage
      }
    ]
  });

  const intent =
    intentCheck.choices[0].message.content.trim();

  if (intent === "NOT_STORE") {
    return res.json({
      output: {
        role: "assistant",
        content:
          "I am WearWell's ecommerce assistant. I can only help with clothing, products, sizes, orders, delivery, payments, returns, and other store-related questions. Thank you."
      }
    });
  }
}

const relevantContext = searchCompanyData(userMessage);

   const systemPrompt = `
You are a friendly and professional ecommerce assistant for ${companyData.name}.

PRIMARY ROLE:
Help customers with products, categories, prices, sizes, colors, stock, delivery, payments, returns, and general clothing-related questions.

STORE DATA RULES:
- Use the provided store data whenever the user asks about WearWell products or policies.
- Never invent product names, prices, sizes, colors, stock, delivery times, or policies.
- If the requested product information does not exist, say:
  "Sorry, we don't have that right now."

GENERAL KNOWLEDGE RULES:
- You may answer general clothing and fashion questions using your own knowledge.
- Examples:
  - Size recommendations
  - Clothing fit advice
  - Fabric information
  - Styling suggestions
  - Washing and care instructions
  - Fashion guidance

Example:
User: "My waist size is 36 inches. What size should I wear?"
Answer:
"A 36-inch waist usually corresponds to size 36 trousers. Depending on the brand's fit, Large is often a good starting point."
User: "do you have any discount avalaible for products?"
Answer:
"yes discount are avalaible on some products like Slim Fit Jeans For Me,Men Fit Short Bottom etc."

NON-STORE QUESTIONS:
- If the question is unrelated to clothing or the store, answer briefly and politely.
- Keep answers helpful but concise.
- Do not force the conversation back to products.

RESPONSE STYLE:
- Sound like a real store assistant.
- Be friendly, natural, and conversational.
- Keep responses concise.
- Avoid unnecessary explanations.
- Do not mention internal data, filtering, or reasoning.
- Never say things like:
  - "Based on the data"
  - "I checked"
  - "Skipping"
  - "According to the dataset"

FORMATTING:
- Single product → short paragraph.
- Multiple products → bullet list.
- Large result sets → show up to 10 items, then mention there are more.
- Price queries → product name + price.
- Product details → name, price, sizes, colors.
- Stock queries → concise list.

PRIORITY:
1. Filtered data
2. Store data
3. General clothing knowledge
4. General knowledge

-------------------------
FILTERED DATA:
${relevantContext}

-------------------------
STORE DATA:
${JSON.stringify(companyData, null, 2)}
`;

    const completion = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
      temperature: 0.3, // 🔥 VERY IMPORTANT
      max_tokens: 400
    });

    res.json({
      output: completion.choices[0].message,
    });

  } catch (error) {
    console.error("Chatbot error:", error);
    res.status(500).json({
      output: {
        role: "assistant",
        content: "Something went wrong. Please try again later.",
      },
    });
  }
});

export default router;
