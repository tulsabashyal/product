

const ContactUs = require("../models/contact.js"); 
const express = require('express');
const router = express.Router();

// async function submitContactForm (req, res) {
//     try {
//         // Destructure form data from the request body
//         const { name, email, phone, country, job_title, job_description, customer_inquiries } = req.body;

//         // Validate required fields
//         if (!name || !email || !phone) {
//             return res.status(400).json({ 
//                 error: "Name, email, and phone are required fields." 
//             });
//         }

//         // Create a new contact form entry in the database
//         const submission = await ContactUs.create({
//             name,
//             email,
//             phone,
//             country: country || null, // Default to null if not provided
//             job_title: job_title || null,
//             job_description: job_description || null,
//             customer_inquiries: customer_inquiries || null,
//         });

        
        


//     } catch (error) {
//         console.error("Error submitting contact form:", error.message);
//         res.status(500).json({
//             error: "An internal server error occurred. Please try again later.",
//         });
//     }
// }

 async function submitForm (req, res)  {
    try {
        const { name, lastName, phone, email, country, companyName, job_title, job_description, customer_inquiries } = req.body;

        // Save the form data to the database
        await ContactUs.create({
            name,
            lastName,
            phone,
            email,
            country,
            companyName,
            job_title,
            job_description,
            customer_inquiries,
        });

        // Send a success response
        res.status(200).json({ message: 'Form submitted successfully!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error submitting the form. Please try again later.' });
    }
}
async function getContactInquiries(req, res) {
    try {
        // Fetch all contact inquiries from the database
        const inquiries = await ContactUs.findAll();

        // Render the 'viewInquiries' page and pass the inquiries to it
        res.render('viewInquiries', { inquiries });
    } catch (error) {
        console.error("Error fetching contact inquiries:", error.message);
        res.status(500).json({
            error: "An error occurred while fetching inquiries. Please try again later."
        });
    }
}


module.exports = { getContactInquiries,submitForm };



