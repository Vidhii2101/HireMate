const db = require("../config/db");

// SUBMIT INTERVIEW ANSWER
const submitAnswer = (req, res) => {
    const { question_id, answer_text } = req.body;
    const user_id = req.user.id;

    if (!question_id || !answer_text) {
        return res.status(400).json({
            message: "Question ID and answer are required"
        });
    }

    // Verify that the question belongs to this user's interview
    const checkSql = `
        SELECT q.id
        FROM questions q
        JOIN interviews i ON q.interview_id = i.id
        WHERE q.id = ? AND i.user_id = ?
    `;

    db.query(checkSql, [question_id, user_id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        const insertSql = `
            INSERT INTO answers (question_id, user_id, answer_text)
            VALUES (?, ?, ?)
        `;

        db.query(insertSql, [question_id, user_id, answer_text], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Failed to submit answer"
                });
            }

            res.status(201).json({
                message: "Answer submitted successfully",
                answerId: result.insertId,
                answer: answer_text
            });
        });
    });
};

module.exports = { submitAnswer };