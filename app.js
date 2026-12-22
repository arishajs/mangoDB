import express from "express"
import connectDB from "./config/db.js"

import { dosraBanda, hmaraBanda } from "./middleware/studentMiddlewares.js";

import Student from "./schema/student.js";


import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express()

const PORT = 5000


app.use(express.json())

connectDB()

const users = ["Ansharah", "Areesha", "Hiba"]


app.get("/", (req, res) => {
    res.send("Server is alive")
}

)

// Get 
app.get("/users", hmaraBanda, dosraBanda, async (req, res) => {
    try {

        const students = await Student.find({ course: "Graphic" })
        console.log(students)

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            users: students

        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
})

// Add a user

app.post("/users", hmaraBanda, dosraBanda, async (req, res) => {


    try {

        const { studentName, studentCourse, studentAge } = req.body

        const student = await Student.create({
            name: studentName,
            course: studentCourse,

            age: studentAge
        })
        console.log(student)
        res.status(201).json({
            success: true,
            message: "User created successfully",
            users
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
})

// update 

app.put("/users", hmaraBanda, dosraBanda, async (req, res) => {

    try {


        const updatedStu = await Student.updateOne({
            age: 25,
            name:"Saba",
            course:"UI/Ux"
        })

        console.log(updatedStu)

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            updatedStu
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
})

// delete 

app.delete("/users", hmaraBanda, dosraBanda, async(req, res) => {

    try {
      const deletedData=    await Student.deleteMany({
        course: "AI"
      })
      console.log(deletedData)
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
})
app.listen(PORT, () => {
    console.log(`Example server is running at ${PORT}`)
})