const express=require('express');
const mongoose=require('mongoose');
const router=express.Router();

const Match=require('../models/match');
const Table=require('../models/table');

router.get('/',async(req,res)=>{
    try{
        const matches=await Match.find().populate([
            {path:'home',select:'name village stadium'},
            {path:'guest',select:'name village stadium'},
            {path:'referee',select:'firstName lastName'},
            {path:'assistant1',select:'firstName lastName'},
            {path:'assistant2',select:'firstName lastName'},
            {path:'fourthOfficial',select:'firstName lastName'}
        ]);
        res.json(matches);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.get('/:id',async(req,res)=>{
    try{
        const match=await Match.findById(req.params.id).populate([
            {path:'home',select:'name village stadium'},
            {path:'guest',select:'name village stadium'},
            {path:'referee',select:'firstName lastName'},
            {path:'assistant1',select:'firstName lastName'},
            {path:'assistant2',select:'firstName lastName'},
            {path:'fourthOfficial',select:'firstName lastName'}
        ]);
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

    const{home,guest,homeScore,guestScore}=newMatch;

    async function getOrCreateTable(clubId) {
            let table = await Table.findOne({ club: clubId });
            if (!table) {
                table = new Table({
                    club: clubId,
                    played: 0,
                    win: 0,
                    draw: 0,
                    lose: 0,
                    goals_scored: 0,
                    goals_received: 0,
                    points: 0
                });
            }
            return table;
        }

        const homeTable = await getOrCreateTable(home);
        const guestTable = await getOrCreateTable(guest);

        homeTable.played += 1;
        guestTable.played += 1;

        homeTable.goals_scored += homeScore;
        homeTable.goals_received += guestScore;

        guestTable.goals_scored += guestScore;
        guestTable.goals_received += homeScore;

        homeTable.goalDifference = homeTable.goals_scored - homeTable.goals_received;
        guestTable.goalDifference = guestTable.goals_scored - guestTable.goals_received;

       if (homeScore > guestScore) {
            homeTable.win += 1;
            homeTable.points += 3;

            guestTable.lose += 1;
        } else if (homeScore < guestScore) {
            guestTable.win += 1;
            guestTable.points += 3;

            homeTable.lose += 1;
        } else {
            homeTable.draw += 1;
            guestTable.draw += 1;

            homeTable.points += 1;
            guestTable.points += 1;
        }
        
        await homeTable.save();
        await guestTable.save();

        req.io.emit('addedMatch', newMatch);
        res.status(201).json(newMatch);
   }catch(err){
        console.error('Greška kod dodavanja susreta:', err.message);
        res.status(400).json({ message: err.message });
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