const mongoose=require('mongoose');

const refereeSchema=new mongoose.Schema({
    first_name:String,
    last_name:String,
    village:String
});

module.exports=mongoose.model('referee',refereeSchema,'referees');