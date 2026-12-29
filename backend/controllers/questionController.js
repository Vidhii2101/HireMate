const db = require("../config/db");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// GENERATE NEXT INTERVIEW QUESTION USING GEMINI
const generateQuestion = (req, res) => {
    const { interview_id } = req.body;
    const user_id = req.user.id;

    if (!interview_id) {
        return res.status(400).json({
            message: "Interview ID is required"
        });
    }

    // Check interview ownership
    const interviewSql = `
        SELECT job_role FROM interviews
        WHERE id = ? AND user_id = ?
    `;

    db.query(interviewSql, [interview_id, user_id], async (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Interview not found"
            });
        }

        const jobRole = results[0].job_role;

        // Get previous questions, answers and feedback
        const historySql = `
            SELECT
                q.question_text,
                a.answer_text,
                f.score,
                f.strengths,
                f.weaknesses
            FROM questions q
            LEFT JOIN answers a ON q.id = a.question_id
            LEFT JOIN feedback f ON a.id = f.answer_id
            WHERE q.interview_id = ?
            ORDER BY q.question_number ASC
        `;

        db.query(historySql, [interview_id], async (err, history) => {
            if (err) {
                return res.status(500).json({
                    message: "Failed to fetch interview history"
                });
            }

            try {
                const nextNumber = history.length + 1;

                const previousContext = history.map((item, index) => `
Question ${index + 1}: ${item.question_text}
Answer: ${item.answer_text || "Not answered yet"}
Score: ${item.score ?? "Not evaluated"}
Strengths: ${item.strengths || "N/A"}
Weaknesses: ${item.weaknesses || "N/A"}
                `).join("\n");

                const prompt = `
You are an expert technical interviewer.

Job Role: ${jobRole}
Question Number: ${nextNumber}

Previous interview history:
${previousContext || "This is the first question."}

Generate ONE new interview question for this candidate.

Rules:
- Make the question relevant to the job role.
- Start with fundamental concepts and gradually increase difficulty.
- Consider previous answers and feedback.
- Avoid repeating previous questions.
- Ask only ONE question.
- Do not provide the answer or explanation.
- Return only the question text.
`;

                const response = await ai.models.generateContent({
                    model: "gemini-2.5-flash",
                    contents: prompt
                });

                const question = response.text.trim();

                if (!question) {
                    throw new Error("Gemini returned an empty question");
                }

                const insertSql = `
                    INSERT INTO questions
                    (interview_id, question_text, question_number)
                    VALUES (?, ?, ?)
                `;

                db.query(
                    insertSql,
                    [interview_id, question, nextNumber],
                    (err, result) => {
                        if (err) {
                            return res.status(500).json({
                                message: "Failed to save question"
                            });
                        }

                        res.status(201).json({
                            message: "AI question generated successfully",
                            questionId: result.insertId,
                            questionNumber: nextNumber,
                            question
                        });
                    }
                );

            } catch (error) {
                console.error("Gemini Question Error:", error);

                res.status(500).json({
                    message: "AI question generation failed"
                });
            }
        });
    });
};

module.exports = { generateQuestion };