const express = require('express')
const router = express.Router()
const UserProblem = require('../models/UserProblem')
const authMiddlewares = require('../middlewares/authMiddlewares')
const Problem = require('../models/Problem')
const mongoose = require('mongoose')

router.post('/', authMiddlewares, async (req,res)=>{
    
    try {
        const {problemId} = req.body
        const userId = req.user.userId
        if(!problemId){
            return res.status(400).json({message: "Problem ID is required"})
        }

        const valid = mongoose.Types.ObjectId.isValid(problemId)
        if(!valid){
            return res.status(400).json({message: "Invalid Problem ID"})
        }

        const problem = await Problem.findById(problemId)
        if(!problem){
            return res.status(404).json({message: "Problem not found"})
        }

        const existingUserProblem = await UserProblem.findOne({userId, problemId})
        if(existingUserProblem){
            return res.status(409).json({message: "Problem already saved"})
        }
        
        const userProblem = await new UserProblem({
            userId,
            problemId,
        }).save()

        return res.status(201).json({message: "Problem saved successfully", userProblem})
        
    } catch (error) {
        console.error(error)
        if(error.code === 11000){
            return res.status(409).json({message: "Problem already saved"})
        }
        return res.status(500).json({message: "Internal server error"})
    }
        
})

module.exports = router