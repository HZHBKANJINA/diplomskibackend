const express=require('express');
const mongoose=require('mongoose');
const router=express.Router();

const Table=require('../models/table');

router.get('/',async(req,res)=>{
    try{
        const tables=await Table.find().populate({path:'club',select:'name'});
        res.json(tables);
    }catch(err){
        res.status(500).json({message:err.message}).populate({path:'club',select:'name'});
    }
});

router.get('/:id',async(req,res)=>{
    try{
        const table=await Table.findById(req.params.id).populate({path:'club',select:'name'});
        if(table){
            res.json(table);
        }else{
            return res.status(404).json({message:'Tablica nije pronađena'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.post('/',async(req,res)=>{
    const table=new Table(req.body);
    try{
        const newTable=await table.save();
        res.status(201).json(newTable);
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const table=await Table.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(table){
            res.json(table);
        }else{
            return res.status(404).json({message:'Tablica nije pronađena'});
        }
    }catch(err){
        res.status(400).json({message:err.message});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const table=await Table.findByIdAndDelete(req.params.id);
        if(table){
            res.json(table);
        }else{
            return res.status(404).json({message:'Tablica nije pronađena'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

module.exports=router;