import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import cookieParser from "cookie-parser"
import authRoutes from './routes/auth.routes.js' 
import categoryRoutes from './routes/category-routes.js'
import reportRoutes from './routes/reports.routes.js'
import commentRoutes from './routes/comment.routes.js'
import upvoteRoutes from './routes/upvote.routes.js'
import adminRoutes from './routes/admin.routes.js'
import notificationRoutes from './routes/notification.routes.js'
import analyticsRoutes from './routes/analytics.routes.js'
import adminnotificationRoutes from './routes/admin-notifications.routes.js'
dotenv.config();
console.log("JWT_SECRET:", process.env.JWT_SECRET);

const app=express();
app.use(helmet());
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://civic-connects.netlify.app"
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());
app.use('/api/auth',authRoutes)
app.use('/api/reports',reportRoutes);
app.use('/api/categories',categoryRoutes);
app.use('/api/comments',commentRoutes);
app.use('/api/upvotes',upvoteRoutes);
app.use('/api/admin',adminRoutes);
app.use('/api/notifications',notificationRoutes);
app.use('/api/analytics',analyticsRoutes);
app.use('/api/adminnotifications',adminnotificationRoutes);
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

app.get('/api/health',(req,res)=>{
    res.status(200).json({success:true,message:"API is running successfully"})
})
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});
const PORT=5000
app.listen(PORT,()=>{
    console.log(`Listening at port ${PORT}`);
})
