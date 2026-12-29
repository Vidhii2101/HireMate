
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { registerUser, loginUser } = require("../controllers/authController");

// Registration API
router.post("/register", registerUser);
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login an existing user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: testuser1@gmail.com
 *               password:
 *                 type: string
 *                 example: Test123456
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid email or password
 */

// Login API
router.post("/login", loginUser);
// Protected Test API
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Access granted! You are authenticated.",
        user: req.user
    });
});

module.exports = router;
