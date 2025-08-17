const Work = require('../models/Workspace.js')

const createWork = async (req, res)=>{
  try {
    const work = await Work.create(req.body)
    res.status(201).json({ work })
  } catch (error) {
    console.log(error)
  }
}

const getWork = async (req, res)=>{
  try {
    const {teamId} = req.params
    const work = await Work.find({_id: teamId})
    
    res.status(201).json({ work })
  } catch (error) {
    console.log(error)
  }
}

module.exports = {
  createWork, getWork
}