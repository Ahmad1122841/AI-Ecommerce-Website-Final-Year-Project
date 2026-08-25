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
// import chatRouter from './routes/chatRoute.js'
import chatbot from './routes/chatbot.js'


// App Config
const app = express()
const port = process.env.PORT || 4000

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

export default app