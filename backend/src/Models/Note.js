import mongoose from "mongoose";

// 1- Create a schema for the note
// 2- Model base off that schema

const noteSchema = new mongoose.Schema(
  { 
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, //created at and updated at fields will be automatically added to the schema
  },
);

const  Note = mongoose.model('Note', noteSchema);   // model name is Note and the schema is noteSchema

export default Note;