const mongoose = require('mongoose')

const WorkSchema = new mongoose.Schema({ //this sets the specific type of data each document has within the collection
  workspaceName: {
    type:String,
    required:[true, 'must provide name'], //these are validators that control what the user can input
    trim:true, //removes extra spaces
  },
  workspaceEmail: {
    type:String,
    defualt: ''
  }
})

module.exports = mongoose.model('Work', WorkSchema);