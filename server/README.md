# Pizza Delivery Application

A full-stack pizza delivery web application built with React, Node.js, Express, and MongoDB.
Developed as part of the AICTE OASIS Infobyte SIP Internship — Level 3 Task.

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT with bcrypt password hashing
- **Email Notifications:** Nodemailer with Gmail SMTP
- **Payment Gateway:** Razorpay (test mode — see note below)

## Features

1. Full stack app using React, MongoDB, and Node.js
2. Admin and user login with registration and JWT authentication
3. Users can view available pizza varieties on the dashboard
4. Custom pizza builder — choose base, sauce, cheese, and veggies
5. Razorpay payment integration in test mode (see limitation note)
6. Admin inventory management — view and update stock levels
7. Stock automatically deducts after each order moves to kitchen
8. Low-stock email alert sent to admin when any item drops below 20 units
9. Admin updates order status: Placed → In Kitchen → Out for Delivery → Delivered
10. Status changes immediately reflected on user's order tracking page

## How to Run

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

Open `http://localhost:5173` in your browser.

## Razorpay Note

Razorpay integration is fully coded using the official SDK and real test API keys were obtained. However, Razorpay requires bank/UPI account linking to activate API order creation even in test mode. This step was not completed to avoid sharing personal banking details. The code is production-ready and will work immediately once bank account activation is completed — no code changes required.

## Email Notifications

Low-stock alerts are automatically sent to the admin email when any ingredient drops below 20 units, triggered each time an order moves to "in kitchen" status.

## Author

Srinidhi S — AICTE OASIS Infobyte SIP Internship 2026