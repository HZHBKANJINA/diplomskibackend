const express=require('express');
const mongoose=require('mongoose');
const router=express.Router();

const Player=require('../models/player');

router.get('/',async(req,res)=>{
    try{
        const players=await Player.find().populate({path:'club',select:'name'});
        res.json(players);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/:id',async(req,res)=>{
    try{
        const player=await Player.findById(req.params.id).populate({path:'club',select:'name'});
        if(player){
            res.json(player);
        }else{
            return res.status(404).json({message:'Igrač nije pronađen'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.post('/',async(req,res)=>{
    const player=new Player(req.body);
    try{
        const newPlayer=await player.save();
        req.io.emit('addedPlayer',newPlayer);
        res.status(201).json(newPlayer);
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const player=await Player.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(player){
            res.json(player);
        }else{
            return res.status(404).json({message:'Igrač nije pronađen'});
        }
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const player=await Player.findByIdAndDelete(req.params.id);
        if(player){
            res.json(player);
        }else{
            return res.status(404).json({message:'Igrač nije pronađen'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

module.exports=router;