import express from 'express'
import { authenticationMiddleware } from './middleware/auth.middleware.js';
import userRoutes from './routes/user.routes.js';
import urlRouter from './routes/url.routes.js';
import { url } from 'inspector';
import 'dotenv/config.js';
const app = express();
const PORT = process.env.Port ?? 8000;

app.use(express.json());
app.use(authenticationMiddleware);

app.get('/', (req,res) => {
    return res.json({ status: 'server is up and running....'})
})

app.use('/user', userRoutes);
app.use(urlRouter);

app.listen(PORT,() =>{
    console.log(`Server is running on PORT ${PORT}`)
})
