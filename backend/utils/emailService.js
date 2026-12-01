const nodemailer = require("nodemailer");

const sendOTPEmail = async (email, otp) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "BloodLink - Password Reset OTP",
        html: `
            <h2>BloodLink Password Reset</h2>
            <p>Your OTP for password reset is:</p>
            <h1>${otp}</h1>
            <p>This OTP is valid for 5 minutes.</p>
            <p>Please do not share this OTP with anyone.</p>
        `,
    };

    await transporter.sendMail(mailOptions);
};

module.exports = sendOTPEmail;
