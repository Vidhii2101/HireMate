const express = require("express");
const router = express.Router();

const { submitAnswer } = require("../controllers/answerController");
const authMiddleware = require("../middleware/authMiddleware");
/**
 * @swagger
 * /api/answers/submit:
 *   post:
 *     summary: Submit an interview answer
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question_id
 *               - answer_text
 *             properties:
 *               question_id:
 *                 type: integer
 *                 example: 1
 *               answer_text:
 *                 type: string
 *                 example: I have experience building React applications.
 *     responses:
 *       201:
 *         description: Answer submitted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Question not found
 */

// Submit Interview Answer (Protected)
router.post("/submit", authMiddleware, submitAnswer);

module.exports = router;