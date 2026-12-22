import mongoose from 'mongoose';
const { Schema } = mongoose;

const studentSchema = new Schema({
    name: String,

    course: String,
    age: Number,

});

const Student = mongoose.model("students", studentSchema);

export default Student