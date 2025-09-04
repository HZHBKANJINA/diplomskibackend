require('dotenv').config();

const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const http=require('http');
const {Server}=require('socket.io');

const app=express();
const server=http.createServer(app);
const PORT=process.env.PORT;
const MONGODB_URI=process.env.MONGODB_URI;

const io=new Server(server,{
    cors:{
        origin:'http://localhost:8080',
        methods:['GET','POST','PUT','DELETE']
    }
});

app.use(express.json({ limit: '15mb' }));
app.use(cors());
app.use((req,res,next)=>{
    req.io=io;
    next();
});

mongoose.connect(MONGODB_URI,{ useNewUrlParser: true, useUnifiedTopology: true});
const connection=mongoose.connection;

connection.once('open',()=>{
    console.log('Konekcija uspostavljena');
});

io.on('connection', (socket) => {
    console.log('Socket.io korisnik spojen:', socket.id);
});

require('./models/club');
require('./models/match');
require('./models/player');
require('./models/referee');
require('./models/table');
require('./models/user');

const clubsRouter=require('./routes/clubs');
const matchesRouter=require('./routes/matches');
const playersRouter=require('./routes/players');
const refereesRouter=require('./routes/referees');
const tablesRouter=require('./routes/tables');
const usersRouter=require('./routes/users');

app.use('/clubs',clubsRouter);
app.use('/matches',matchesRouter);
app.use('/players',playersRouter);
app.use('/referees',refereesRouter);
app.use('/tables',tablesRouter);
app.use('/users',usersRouter);

server.listen(PORT,()=>{
    console.log(`Server je pokrenut na portu ${PORT}`);
});