import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";

export const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    // Save to MongoDB
    await Contact.create({ name, email, subject, message });

    // Email notification
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `📬 New Message: ${subject}`,
      html: `
        <div style="font-family:'DM Sans',sans-serif;max-width:520px;margin:auto;background:#111;color:#f5f5f0;padding:2rem;border-radius:4px;border:1px solid rgba(201,151,62,0.3)">
          <h2 style="color:#e8b84b;margin-bottom:1.5rem;font-size:1.2rem;letter-spacing:0.05em">NEW PORTFOLIO MESSAGE</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="color:#888;font-size:0.8rem;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05);width:90px">FROM</td><td style="font-size:0.9rem;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05)">${name}</td></tr>
            <tr><td style="color:#888;font-size:0.8rem;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05)">EMAIL</td><td style="font-size:0.9rem;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05)">${email}</td></tr>
            <tr><td style="color:#888;font-size:0.8rem;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05)">SUBJECT</td><td style="font-size:0.9rem;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05)">${subject}</td></tr>
          </table>
          <div style="margin-top:1.5rem">
            <p style="color:#888;font-size:0.8rem;margin-bottom:0.5rem;letter-spacing:0.1em">MESSAGE</p>
            <p style="background:#1a1a1a;padding:1rem;border-left:2px solid #c9973e;color:#cbd5e1;line-height:1.7;font-size:0.9rem">${message}</p>
          </div>
        </div>
      `,
    });

    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact error:", error.message);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};
