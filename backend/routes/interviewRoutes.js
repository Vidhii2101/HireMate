const express = require("express");
const router = express.Router();

const {
    startInterview,
    completeInterview
} = require("../controllers/interviewController");
const authMiddleware = require("../middleware/authMiddleware");

// Start Interview (Protected Route)
router.post("/start", authMiddleware, startInterview);
// Complete Interview (Protected Route)
router.patch("/complete", authMiddleware, completeInterview);
/**
 * @swagger
 * /api/interviews/complete:
 *   patch:
 *     summary: Complete an ongoing interview
 *     tags: [Interviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - interview_id
 *             properties:
 *               interview_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Interview completed successfully
 *       404:
 *         description: Ongoing interview not found
 */
module.exports = router;