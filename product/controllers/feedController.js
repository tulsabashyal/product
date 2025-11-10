const Feedback = require("../models/feed");

const submitFeedback = async (req, res) => {
  try {
    const { name, company, service, rating, feedback } = req.body;

    // Create feedback record in the database
    const newFeedback = await Feedback.create({
      name,
      company,
      service,
      rating,
      feedback,
    });

    res.status(201).json({
      message: "Feedback submitted successfully!",
      feedback: newFeedback,
    });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    res.status(500).json({ message: "Error submitting feedback!", error });
  }
};

const fetchFeedback = async (req, res) => {
  try {
    // Fetch all feedback records
    const feedbacks = await Feedback.findAll({
      order: [["createdAt", "DESC"]],
    });

    // Render the `feed.ejs` view with fetched feedbacks
    res.render("fed", { feedbacks });
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    res.status(500).send("Error fetching feedbacks!");
  }

  
};

const fetchback = async (req, res) => {
    try {
      // Fetch all feedback records
      const feedbacks = await Feedback.findAll({
        order: [["createdAt", "DESC"]],
      });
  
      // Render the `feed.ejs` view with fetched feedbacks
      res.render("customer", { feedbacks });
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
      res.status(500).send("Error fetching feedbacks!");
    }
  
    
  };

module.exports = {
  submitFeedback,
  fetchFeedback,
  fetchback,
};
