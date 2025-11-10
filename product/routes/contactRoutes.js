// const express = require("express");
// const router = express.Router();
// const contactController = require("../controllers/contactController"); 


// // router.post('/api/post/contact', contactController.submitContactForm);
// router.get('/view-inquiries',contactController. getContactInquiries);
// router.post('/api/post/contact', contactController.submitForm);


// module.exports = router;
const express = require("express");
const router = express.Router();
const { submitForm, getContactInquiries } = require("../controllers/contactController");

// Define routes
router.post("/api/post/contact", submitForm);
router.get("/view-inquiries", getContactInquiries);

module.exports = router;
