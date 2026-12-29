const express = require("express");
const router = express.Router();

const { evaluateAnswer } = require("../controllers/feedbackController");
const authMiddleware = require("../middleware/authMiddleware");
/**
 * @swagger
 * /api/feedback/evaluate:
 *   post:
 *     summary: Evaluate and save an interview answer using Gemini AI
 *     tags: [Feedback]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - answer_id
 *             properties:
 *               answer_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Feedback generated and saved successfully
 *       404:
 *         description: Answer not found
 *       500:
 *         description: AI evaluation failed
 */

router.post("/evaluate", authMiddleware, evaluateAnswer);

module.exports = router;