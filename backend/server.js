import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'

import userRouter from './routes/userRoute.js'
import productRouter from './routes/product.route.js'
import cartRouter from './routes/cart.route.js'
import orderRouter from './routes/order.route.js'
import wishlistRouter from './routes/wishlist.route.js'
import chatbot from './routes/chatbot.js'

// App Config
const app = express()

// Database Connection
connectDB()

// Connect Cloudinary
connectCloudinary()

// Middlewares
app.use(express.json())
app.use(cors())

// API endpoints
app.use("/api/user", userRouter)
app.use("/api/product", productRouter)
app.use("/api/cart", cartRouter)
app.use("/api/order", orderRouter)
app.use("/api/wishlist", wishlistRouter)
app.use("/api/chatbot", chatbot)

// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "E-commerce API is running"
    })
})

if (process.env.VERCEL !== "production") {
    const port = process.env.PORT || 4000

    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`)
    })
}

// Export app for Vercel
export default app

// Run server locally
// if (process.env.VERCEL !== "1") {
//     const port = process.env.PORT || 4000

//     app.listen(port, () => {
//         console.log(`Server is running on http://localhost:${port}`)
//     })
// }