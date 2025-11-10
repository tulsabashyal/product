const Feedback = require("../models/feedback");

// Controller to handle feedback submission
const submitFeedback = async (req, res) => {
  try {
    const { name, company, service, rating, feedback } = req.body;

    // Validate input
    if (!name || !company || !service || !rating || !feedback) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    // Create a new feedback entry
    const newFeedback = await Feedback.create({
      name,
      company,
      service,
      rating,
      feedback,
    });

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully.",
      data: newFeedback,
    });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

// Controller to get all feedbacks


const getAllFeedbacks = async (req, res) => {
    try {
      const feedbacks = await Feedback.findAll({
        order: [["createdAt", "DESC"]],
      });
  
      // Render the feedbacks.ejs page and pass the feedback data to it
      return res.render("feedbacks", {
        feedbacks,
        message: "Feedbacks retrieved successfully.",
      });
    } catch (error) {
      console.error("Error retrieving feedbacks:", error);
      return res.status(500).json({ success: false, message: "Internal server error." });
    }
  };
  
  
  
  

module.exports = {
  submitFeedback,
  getAllFeedbacks,
};
