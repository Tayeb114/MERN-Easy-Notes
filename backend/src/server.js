import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from 'dotenv'
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"

dotenv.config();


const app = express();
const PORT = process.env.PORT || 5001;

//midleware

app.use(cors({
  origin:"http://localhost:5173"
}));

app.use((req,res,next) => {
  console.log(`Req methid is ${req.method} & Req URL is ${req.url}`);
  next();
})


//middleware
//  this one convert the incomming client request json into a javascript object
// Client sends JSON  ➜  express.json()  ➜  req.body becomes a JS object
app.use(express.json()); // this middleware will parse JSON bodies: req.body

// res.json works on outgoing reesponse coonvert js object -> json


app.use(rateLimiter);  // enforce rate limit



app.use("/api/notes", notesRoutes);


connectDB().then(() => {
  app.listen(5001, () => {
  console.log("Server started on port", PORT);
});
})



