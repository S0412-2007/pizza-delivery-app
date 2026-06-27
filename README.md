# Pizza Delivery Application

A full-stack pizza delivery web application built with React, Node.js, Express, and MongoDB.
Developed as part of the AICTE OASIS Infobyte SIP Internship — Level 3 Task.

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT with bcrypt password hashing
- **Email Notifications:** Nodemailer with Gmail SMTP
- **Payment Gateway:** Razorpay (test mode)

## Live Demo

- **Frontend:** https://pizza-delivery-app-sigma.vercel.app
- **Backend API:** https://pizza-delivery-app-y6u9.onrender.com

## Features

1. Full stack app using React, MongoDB, and Node.js
2. Admin and user login with registration and JWT authentication
3. Users can view available pizza varieties on the dashboard
4. Custom pizza builder — choose base, sauce, cheese, and veggies
5. Razorpay payment integration in test mode
6. Admin inventory management — view and update stock levels
7. Stock automatically deducts after each order moves to kitchen
8. Low-stock email alert sent to admin when any item drops below 20 units
9. Admin updates order status: Placed → In Kitchen → Out for Delivery → Delivered
10. Status changes immediately reflected on user's order tracking page

## How to Run Locally

### Backend
```bash
cd server
npm install
node seed.js
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Author

Srinidhi S — AICTE OASIS Infobyte SIP Internship 2026