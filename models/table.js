const mongoose=require('mongoose');

const tableSchema=new mongoose.Schema({
    club:{type:mongoose.Schema.Types.ObjectId,ref:'club'},
    played:Number,
    win:Number,
    draw:Number,
    lose:Number,
    goals_scored:Number,
    goals_received:Number,
    points:Number,
    goalDifference:Number
});

module.exports=mongoose.model('table',tableSchema,'tables')