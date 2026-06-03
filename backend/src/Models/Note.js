import mongoose from "mongoose";

// 1- Create a shema for the note
// 2- model base off that shema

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


const Note = mongoose.model('Note', noteSchema);

export default Note;