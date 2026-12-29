const express = require("express");
const router = express.Router();

const { getInterviewHistory } = require("../controllers/historyController");
const authMiddleware = require("../middleware/authMiddleware");
/**
 * @swagger
 * /api/history:
 *   get:
 *     summary: Get logged-in user's interview history
 *     tags: [History]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Interview history fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Failed to fetch interview history
 */

// Get User Interview History
router.get("/", authMiddleware, getInterviewHistory);

module.exports = router;