const SalesAgentRequest = require("../models/SalesAgentRequest");
const sendEmail = require("../utils/sendEmail");

const ALLOWED_STATUSES = ["Pending", "Reviewed", "Approved", "Rejected"];

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Public: Submit a new Sales Agent partnership request
exports.submitSalesAgentRequest = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      country,
      city,
      experience,
      currentOccupation,
      linkedinOrWebsite,
      message,
    } = req.body;

    if (!fullName || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        error: "Please fill in all required fields (Name, Email, Phone, and Message).",
      });
    }

    const trimmedEmail = String(email).trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid email address.",
      });
    }

    const cleanCountry =
      country && country !== "Select Country" ? String(country).trim() : "";
    const cleanExperience =
      experience && experience !== "Select Experience"
        ? String(experience).trim()
        : "";

    const newRequest = new SalesAgentRequest({
      fullName: String(fullName).trim(),
      email: trimmedEmail,
      phone: String(phone).trim(),
      country: cleanCountry,
      city: city ? String(city).trim() : "",
      experience: cleanExperience,
      currentOccupation: currentOccupation ? String(currentOccupation).trim() : "",
      linkedinOrWebsite: linkedinOrWebsite ? String(linkedinOrWebsite).trim() : "",
      message: String(message).trim(),
    });

    await newRequest.save();
    console.log(`[SALES_AGENT] Request saved: ${newRequest._id} from ${newRequest.fullName}`);

    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    const safeName = escapeHtml(newRequest.fullName);
    const safeEmail = escapeHtml(newRequest.email);
    const safePhone = escapeHtml(newRequest.phone);
    const safeCountry = escapeHtml(newRequest.country || "Not specified");
    const safeCity = escapeHtml(newRequest.city || "Not specified");
    const safeExperience = escapeHtml(newRequest.experience || "Not specified");
    const safeOccupation = escapeHtml(newRequest.currentOccupation || "Not specified");
    const safeLink = escapeHtml(newRequest.linkedinOrWebsite || "");
    const safeMessage = escapeHtml(newRequest.message);

    // 1. Confirmation email to the applicant (requester)
    const applicantEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #e0e0e0; border-radius: 10px; color: #222;">
        <h2 style="color: #0082A4; margin-top: 0;">Sales Agent Application Received</h2>
        <p>Hi ${safeName},</p>
        <p>Thank you for your interest in partnering with <strong>Puramente Jewel</strong> as a Sales Agent.</p>
        <p>We have received your application and shared a copy with our partnership team. Our team will review your profile and get back to you within 24-48 business hours.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-weight: bold; color: #0082A4; margin-bottom: 10px;">Your Submitted Details:</p>
        <p style="margin: 6px 0;"><strong>Full Name:</strong> ${safeName}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 6px 0;"><strong>Phone / WhatsApp:</strong> ${safePhone}</p>
        <p style="margin: 6px 0;"><strong>Location:</strong> ${safeCity}, ${safeCountry}</p>
        <p style="margin: 6px 0;"><strong>Sales Experience:</strong> ${safeExperience}</p>
        <p style="margin: 6px 0;"><strong>Background / Role:</strong> ${safeOccupation}</p>
        ${safeLink ? `<p style="margin: 6px 0;"><strong>Profile / Website:</strong> ${safeLink}</p>` : ""}
        <div style="background-color: #f4fbfd; padding: 14px; border-left: 3px solid #0082A4; border-radius: 4px; margin-top: 14px;">
          <p style="margin: 0 0 6px 0; font-weight: bold;">Your Message:</p>
          <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="margin-top: 20px; font-size: 12px; color: #666;">Best regards,<br/>Puramente International / Puramente Jewel Team</p>
      </div>
    `;

    // 2. Notification email to Admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #e0e0e0; border-radius: 10px; color: #222;">
        <h2 style="color: #0082A4; margin-top: 0;">New Sales Agent Partnership Request</h2>
        <p>A new candidate has applied to work as a Sales Agent on the Puramente website.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="margin: 6px 0;"><strong>Full Name:</strong> ${safeName}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p style="margin: 6px 0;"><strong>Phone / WhatsApp:</strong> ${safePhone}</p>
        <p style="margin: 6px 0;"><strong>Country:</strong> ${safeCountry}</p>
        <p style="margin: 6px 0;"><strong>City / Region:</strong> ${safeCity}</p>
        <p style="margin: 6px 0;"><strong>Sales Experience:</strong> ${safeExperience}</p>
        <p style="margin: 6px 0;"><strong>Current Occupation:</strong> ${safeOccupation}</p>
        ${safeLink ? `<p style="margin: 6px 0;"><strong>LinkedIn / Website:</strong> ${safeLink}</p>` : ""}
        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; margin-top: 18px;">
          <p style="margin: 0 0 6px 0; font-weight: bold;">Applicant Message:</p>
          <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
        </div>
        <br />
        <a href="${frontendUrl}/admin/sales-agents" style="display: inline-block; background-color: #0082A4; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">View in Admin Panel</a>
      </div>
    `;

    const adminRecipient = process.env.RECEIVER_EMAIL || process.env.EMAIL_USER;

    const [applicantEmailResult, adminEmailResult] = await Promise.all([
      sendEmail({
        to: newRequest.email,
        subject: "We received your Sales Agent request - Puramente Jewel",
        html: applicantEmailHtml,
        emailType: "customer",
      }),
      sendEmail({
        to: adminRecipient,
        subject: `New Sales Agent Request from ${newRequest.fullName}`,
        html: adminEmailHtml,
        emailType: "admin",
      }),
    ]);

    return res.status(201).json({
      success: true,
      message: "Sales agent request submitted successfully! Confirmation sent to your email.",
      data: newRequest,
      emailStatus: {
        applicantSent: Boolean(applicantEmailResult?.success),
        adminSent: Boolean(adminEmailResult?.success),
      },
    });
  } catch (error) {
    console.error(`[ERROR] Sales agent request error: ${error.message}`);
    return res.status(500).json({
      success: false,
      error: "Failed to submit sales agent request.",
    });
  }
};

// Admin: Get all Sales Agent requests
exports.getAllSalesAgentRequests = async (req, res) => {
  try {
    const requests = await SalesAgentRequest.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: requests });
  } catch (error) {
    console.error("Error fetching sales agent requests:", error);
    return res.status(500).json({
      success: false,
      error: "Server error fetching sales agent requests.",
    });
  }
};

// Admin: Update request status
exports.updateSalesAgentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        error: "Invalid status value.",
      });
    }

    const request = await SalesAgentRequest.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!request) {
      return res.status(404).json({ success: false, error: "Request not found" });
    }
    return res.status(200).json({ success: true, data: request });
  } catch (error) {
    console.error("Error updating sales agent status:", error);
    return res.status(500).json({ success: false, error: "Server error." });
  }
};

// Admin: Delete request
exports.deleteSalesAgentRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await SalesAgentRequest.findByIdAndDelete(id);
    if (!request) {
      return res.status(404).json({ success: false, error: "Request not found" });
    }
    return res.status(200).json({
      success: true,
      message: "Sales agent request deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting sales agent request:", error);
    return res.status(500).json({
      success: false,
      error: "Server error deleting sales agent request.",
    });
  }
};
