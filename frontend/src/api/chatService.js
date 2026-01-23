// src/api/chatService.js

const API_BASE_URL = "http://localhost:8000"; // Change if your backend URL is different

/**
 * Sends a question to the AI chat endpoint and returns the response.
 * @param {string} question - The user's message or question
 * @returns {Promise<string>} - The AI's answer
 */
export async function sendMessage(question) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    // Assuming your backend returns { answer: "..." }
    return data.answer || "No answer returned.";
  } catch (error) {
    console.error("Error sending message:", error);
    return "Failed to get response from AI.";
  }
}
