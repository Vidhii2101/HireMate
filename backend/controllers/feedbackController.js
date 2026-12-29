const { GoogleGenAI } = require("@google/genai");
const db = require("../config/db");
require("dotenv").config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// EVALUATE AND SAVE INTERVIEW FEEDBACK
const evaluateAnswer = async (req, res) => {
    try {
        const { answer_id } = req.body;

        if (!answer_id) {
            return res.status(400).json({
                message: "Answer ID is required"
            });
        }

        // Get answer, question and job role
        const sql = `
            SELECT a.answer_text, q.question_text, i.job_role
            FROM answers a
            JOIN questions q ON a.question_id = q.id
            JOIN interviews i ON q.interview_id = i.id
            WHERE a.id = ? AND a.user_id = ?
        `;

        db.query(sql, [answer_id, req.user.id], async (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Answer not found"
                });
            }

            try {
                const { answer_text, question_text, job_role } = results[0];

                const prompt = `
You are an expert interview evaluator.

Job Role: ${job_role}
Question: ${question_text}
Candidate Answer: ${answer_text}

Evaluate this answer.

Return ONLY valid JSON:
{
  "score": 7,
  "strengths": "Candidate strengths",
  "weaknesses": "Areas to improve",
  "improved_answer": "Improved version of the answer"
}

Score must be between 0 and 10.
`;

                const response = await ai.models.generateContent({
                    model: "gemini-2.5-flash",
                    contents: prompt
                });

                const feedback = JSON.parse(response.text);

                if (
                    typeof feedback.score !== "number" ||
                    feedback.score < 0 ||
                    feedback.score > 10 ||
                    !feedback.strengths ||
                    !feedback.weaknesses ||
                    !feedback.improved_answer
                ) {
                    throw new Error("Invalid feedback format");
                }

                const insertSql = `
                    INSERT INTO feedback
                    (answer_id, score, strengths, weaknesses, improved_answer)
                    VALUES (?, ?, ?, ?, ?)
                `;

                db.query(
                    insertSql,
                    [
                        answer_id,
                        feedback.score,
                        feedback.strengths,
                        feedback.weaknesses,
                        feedback.improved_answer
                    ],
                    (err, result) => {
                        if (err) {
                            return res.status(500).json({
                                message: "Failed to save feedback"
                            });
                        }

                        res.status(200).json({
                            message: "Answer evaluated and feedback saved successfully",
                            feedbackId: result.insertId,
                            feedback
                        });
                    }
                );

            } catch (error) {
                console.error("Gemini Error:", error);

                res.status(500).json({
                    message: "AI evaluation failed"
                });
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = { evaluateAnswer };