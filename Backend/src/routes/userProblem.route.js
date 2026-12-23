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

router.get('/', authMiddlewares, async (req,res)=>{
    try {
        const userId = req.user.userId
        const savedProblems = await UserProblem.find({userId}).populate('problemId')
        return res.status(200).json({message: "Saved problems fetched successfully", savedProblems})
    }
    catch (error) {
        console.error(error)
        return res.status(500).json({message: "Internal server error"})
    }
})

router.patch('/:id',authMiddlewares, async (req,res)=>{
    try{
        const userId = req.user.userId
        const {id} = req.params
        const valid = mongoose.Types.ObjectId.isValid(id)
        if(!valid){
            return res.status(400).json({message: "Invalid UserProblem ID"})
        }
        const {personalNotes, revisionFrequencyDays, nextRevisionDate} = req.body

        const updateFields = {}
        
        if(personalNotes!==undefined ){
            updateFields.personalNotes = personalNotes
        }
        if(revisionFrequencyDays!==undefined){
            if(revisionFrequencyDays === null){
                updateFields.revisionFrequencyDays = null
            }
            else{
            const validFrequency = Number.isInteger(revisionFrequencyDays) && revisionFrequencyDays > 0
            if(!validFrequency){
                return res.status(400).json({message: "Invalid revision frequency"})
            }
            updateFields.revisionFrequencyDays = revisionFrequencyDays
            }
        }
        if(nextRevisionDate!==undefined){
            if(nextRevisionDate === null){
                updateFields.nextRevisionDate = null
            }
            else{
                const date = new Date(nextRevisionDate)
                if(isNaN(date.getTime())){
                    return res.status(400).json({message: "Invalid next revision date"})
                }
                updateFields.nextRevisionDate = date
            }
        }


        if(Object.keys(updateFields).length === 0){
            return res.status(400).json({message: "No fields to update"})
        }


        const updatedUser = await UserProblem.findOneAndUpdate({_id: id, userId }, {$set: updateFields}, {new: true, runValidators: true})
        if(!updatedUser){
            return res.status(404).json({message: "Problem not found"})
        }
        return res.status(200).json({message: "Problem updated successfully", updatedUser})

    }
    catch (error) {
        console.error(error)
        return res.status(500).json({message: "Internal server error"})
    }
})

module.exports = router