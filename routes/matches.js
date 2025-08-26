const express=require('express');
const mongoose=require('mongoose');
const router=express.Router();

const Match=require('../models/match');

router.get('/',async(req,res)=>{
    try{
        const matches=await Match.find();
        res.json(matches);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/:id',async(req,res)=>{
    try{
        const match=await Match.findById(req.params.id);
        if(match){
            res.json(match);
        }else{
            return res.status(404).json({message:'Utakmica nije pronađena'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.post('/',async(req,res)=>{
    const match=new Match(req.body);
    try{
        const newMatch=await match.save();
        res.status(201).json(newMatch);
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const match=await Match.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(match){
            res.json(match);
        }else{
            return res.status(404).json({message:'Utakmica nije pronađena'});
        }
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const match=await Match.findByIdAndDelete(req.params.id);
        if(match){
            res.json(match);
        }else{
            return res.status(404).json({message:'Utakmica nije pronađena'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

module.exports=router;