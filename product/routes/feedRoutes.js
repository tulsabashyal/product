const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/feedController");

// Submit feedback
router.post("/feed/submit", feedbackController.submitFeedback);

// Fetch and render feedbacks
router.get("/feed/back", feedbackController.fetchFeedback);
router.get("/feed/fetch", feedbackController.fetchback);
// router.get("/feed/fetch", feedbackController.fetchFeed);

module.exports = router;
