const express=require('express');
const mongoose=require('mongoose');
const router=express.Router();

const Club=require('../models/club');

router.get('/',async(req,res)=>{
    try{
        const clubs=await Club.find();
        res.json(clubs);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/:id',async(req,res)=>{
    try{
        const club=await Club.findById(req.params.id);
        if(club){
            res.json(club);
        }else{
            return res.status(404).json({message:'Klub nije pronađen'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.post('/',async(req,res)=>{
    const club=new Club(req.body);
    try{
        const newClub=await club.save();
        req.io.emit('addedClub',newClub);
        res.status(201).json(newClub);
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const club=await Club.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(club){
            res.json(club);
        }else{
            return res.status(404).json({message:'Klub nije pronađen'});
        }
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const club=await Club.findByIdAndDelete(req.params.id);
        if(club){
            res.json(club);
        }else{
            return res.status(404).json({message:'Klub nije pronađen'});
        }
    }catch(err){
       res.status(500).json({message:err.message}); 
    }
});

module.exports=router;