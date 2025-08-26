const mongoose=require('mongoose');

const clubSchema=new mongoose.Schema({
    name:String,
    village:String,
    stadium:String
});

module.exports=mongoose.model('club',clubSchema,'clubs');