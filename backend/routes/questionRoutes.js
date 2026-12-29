const express = require("express");
const router = express.Router();

const { generateQuestion } = require("../controllers/questionController");
const authMiddleware = require("../middleware/authMiddleware");
/**
 * @swagger
 * /api/questions/generate:
 *   post:
 *     summary: Generate an AI interview question using Gemini
 *     tags: [Questions]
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
 *       201:
 *         description: AI question generated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Interview not found
 *       500:
 *         description: AI question generation failed
 */

// Generate Interview Question (Protected)
router.post("/generate", authMiddleware, generateQuestion);

module.exports = router;