const express=require('express');
const mongoose=require('mongoose');
const router=express.Router();

const Referee=require('../models/referee');

router.get('/',async(req,res)=>{
    try{
        const referees=await Referee.find();
        res.json(referees);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/:id',async(req,res)=>{
    try{
        const referee=await Referee.findById(req.params.id);
        if(referee){
            res.json(referee);
        }else{
            return res.status(404).json({message:'Sudija nije pronađen'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.post('/',async(req,res)=>{
    const referee=new Referee(req.body);
    try{
        const newReferee=await referee.save();
        res.status(201).json(newReferee);
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const referee=await Referee.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(referee){
            res.json(referee);
        }else{
            return res.status(404).json({message:'Sudija nije pronađen'});
        }
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const referee=await Referee.findByIdAndDelete(req.params.id);
        if(referee){
            res.json(referee);
        }else{
            return res.status(404).json({message:'Sudija nije pronađen'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

module.exports=router;