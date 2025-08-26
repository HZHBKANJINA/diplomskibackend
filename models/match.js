const mongoose=require('mongoose');

const matchSchema=new mongoose.Schema({
    home:{type:mongoose.Schema.Types.ObjectId,ref:'club'},
    guest:{type:mongoose.Schema.Types.ObjectId,ref:'club'},
    home_score:Number,
    guest_score:Number,
    referee:{type:mongoose.Schema.Types.ObjectId,ref:'referee'},
    assistant1:{type:mongoose.Schema.Types.ObjectId,ref:'referee'},
    assistant2:{type:mongoose.Schema.Types.ObjectId,ref:'referee'},
    fourth_official:{type:mongoose.Schema.Types.ObjectId,ref:'referee'}
});

module.exports=mongoose.model('match',matchSchema,'matches');