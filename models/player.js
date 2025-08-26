const mongoose=require('mongoose');

const playerSchema=new mongoose.Schema({
    first_name:String,
    last_name:String,
    picture:String,
    birth_date:Date,
    village:String,
    club:{type:mongoose.Schema.Types.ObjectId,ref:'club'}
});

module.exports=mongoose.model('player',playerSchema,'players');