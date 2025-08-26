require('dotenv').config;

const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const app=express();
const PORT=process.env.PORT;
const MONGODB_URI=process.env.MONGODB_URI;

app.use(express.json());
app.use(cors());

mongoose.connect(MONGODB_URI,{ useNewUrlParser: true, useUnifiedTopology: true});
const connection=mongoose.connection;

connection.once('open',()=>{
    console.log('Konekcija uspostavljena');
});

require('./models/club');
require('./models/match');
require('./models/player');
require('./models/referee');
require('./models/table');

const clubsRouter=require('./routes/clubs');
const matchesRouter=require('./routes/matches');
const playersRouter=require('./routes/players');
const refereesRouter=require('./routes/referees');
const tablesRouter=require('./routes/tables');

app.use('/clubs',clubsRouter);
app.use('/matches',matchesRouter);
app.use('/players',playersRouter);
app.use('/referees',refereesRouter);
app.use('/tables',tablesRouter);

app.listen(PORT,()=>{
    console.log(`Aplikacija radi na portu ${PORT}`);
});