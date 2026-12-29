const db = require("../config/db");

// START INTERVIEW
const startInterview = (req, res) => {
    const { job_role } = req.body;
    const user_id = req.user.id;

    if (!job_role) {
        return res.status(400).json({
            message: "Job role is required"
        });
    }

    const sql = `
        INSERT INTO interviews (user_id, job_role)
        VALUES (?, ?)
    `;

    db.query(sql, [user_id, job_role], (err, result) => {
        if (err) {
            console.error("Start Interview Error:", err);

            return res.status(500).json({
                message: "Failed to start interview"
            });
        }

        res.status(201).json({
            message: "Interview started successfully",
            interviewId: result.insertId,
            job_role: job_role
        });
    });
};
// COMPLETE INTERVIEW
const completeInterview = (req, res) => {
    const { interview_id } = req.body;
    const user_id = req.user.id;

    if (!interview_id) {
        return res.status(400).json({
            message: "Interview ID is required"
        });
    }

    const sql = `
        UPDATE interviews
        SET status = 'completed'
        WHERE id = ? AND user_id = ? AND status = 'ongoing'
    `;

    db.query(sql, [interview_id, user_id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to complete interview"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Ongoing interview not found"
            });
        }

        res.status(200).json({
            message: "Interview completed successfully"
        });
    });
};

module.exports = { startInterview, completeInterview };