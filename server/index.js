import express from 'express'
// import router from './routes/testRoutes.js'
import dotenv from 'dotenv'
import cors from 'cors'
import morgan from 'morgan'
import connectDB from './config/db.js'
import router from './routes/authRoutes.js'
import inventoryRouter from './routes/inventoryRoutes.js'

const app=express();

connectDB();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

dotenv.config();

// app.use('/api/v1',router);
app.use('/api/v1',router)
app.use("/api/v1", inventoryRouter);

const PORT=process.env.PORT

app.listen(PORT,()=>{
    console.log(`Node Server running in ${process.env.DEV_MODE} on PORT ${PORT}`);
})