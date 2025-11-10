const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/feedbackController");

// Route to submit feedback
router.post("/feedback/submit", feedbackController.submitFeedback);
router.get("/feedbacks", feedbackController.getAllFeedbacks);

// Route to get all feedbacks
router.get("/", feedbackController.getAllFeedbacks);

module.exports = router;
