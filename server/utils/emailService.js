const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Sends a low-stock alert email to the admin
exports.sendLowStockAlert = async (itemName, currentStock) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // sending to yourself as the admin
      subject: `Low Stock Alert: ${itemName}`,
      text: `${itemName} stock has dropped to ${currentStock} units, which is below the threshold of 20. Please restock soon.`
    });
    console.log(`Low stock email sent for ${itemName}`);
  } catch (error) {
    console.error('Error sending low stock email:', error);
  }
};