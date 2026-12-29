const db = require("../config/db");

// GET USER INTERVIEW HISTORY
const getInterviewHistory = (req, res) => {
    const user_id = req.user.id;

    const sql = `
        SELECT
            i.id AS interview_id,
            i.job_role,
            i.status,
            i.created_at,
            q.id AS question_id,
            q.question_text,
            q.question_number,
            a.answer_text,
            f.score,
            f.strengths,
            f.weaknesses,
            f.improved_answer
        FROM interviews i
        LEFT JOIN questions q ON i.id = q.interview_id
        LEFT JOIN answers a ON q.id = a.question_id
            AND a.user_id = i.user_id
        LEFT JOIN feedback f ON a.id = f.answer_id
        WHERE i.user_id = ?
        ORDER BY i.created_at DESC, q.question_number ASC
    `;

    db.query(sql, [user_id], (err, results) => {
        if (err) {
            console.error("Interview History Error:", err);

            return res.status(500).json({
                message: "Failed to fetch interview history"
            });
        }

        res.status(200).json({
            message: "Interview history fetched successfully",
            history: results
        });
    });
};

module.exports = { getInterviewHistory };