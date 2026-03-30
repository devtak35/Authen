import express from 'express';
import morgan from 'morgan';

const app = express();
app.use(express.json()); //logger aapke server pe konsi request kb aayi , kitni der pehleaayi konse server pe ayi 
app.use(morgan("dev")); // logger use krlia , morgan ke alag alag mode hai 

export default app;