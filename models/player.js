const mongoose=require('mongoose');

const playerSchema=new mongoose.Schema({
    firstName:String,
    lastName:String,
    nickname:String,
    image:String,
    dressNumber:Number,
    position:String,
    birthDate:Date,
    village:String,
    club:{type:mongoose.Schema.Types.ObjectId,ref:'club'}
});

module.exports=mongoose.model('player',playerSchema,'players');