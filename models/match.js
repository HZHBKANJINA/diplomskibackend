const mongoose=require('mongoose');

const matchSchema=new mongoose.Schema({
    home:{type:mongoose.Schema.Types.ObjectId,ref:'club'},
    guest:{type:mongoose.Schema.Types.ObjectId,ref:'club'},
    homeScore:Number,
    guestScore:Number,
    referee:{type:mongoose.Schema.Types.ObjectId,ref:'referee'},
    assistant1:{type:mongoose.Schema.Types.ObjectId,ref:'referee'},
    assistant2:{type:mongoose.Schema.Types.ObjectId,ref:'referee'},
    fourthOfficial:{type:mongoose.Schema.Types.ObjectId,ref:'referee'}
});

module.exports=mongoose.model('match',matchSchema,'matches');