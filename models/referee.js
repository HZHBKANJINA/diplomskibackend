const mongoose=require('mongoose');

const refereeSchema=new mongoose.Schema({
    firstName:String,
    lastName:String
});

module.exports=mongoose.model('referee',refereeSchema,'referees');