import cors from "cors"
import express from "express"
import mysql from "mysql"

const app = express()

const database = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "contactformdb"
})

app.use(express.json())
app.use(cors())



app.get("/", (req,res) => {
    res.json("this is backend right here")
})
app.get("/contacts", (req,res) => {
    const query = "SELECT * FROM newcontactform"
    database.query(query, (err, data) => {
        if(err) return err
        return res.json(data)
    })
})
app.get("/contacts/:email", (req,res) => {
    const email = req.params.email
    const query = "SELECT * FROM newcontactform WHERE email = ?"
    database.query(query,[email], (err, data) => {
        if(err) {
            console.log(err);
            return res.json("can't find contact")
        }
        console.log("Email Sent")
        console.log(email)
        return res.json(data)
    })
})

app.post("/contact", (req,res) => {
    const query = "INSERT INTO newcontactform (`fullname`, `email`, `productname`, `branch`, `serialno`) VALUES (?,?,?,?,?)" 
    const values = [
        req.body.fullname,
        req.body.email,
        req.body.productname,
        req.body.branch,
        req.body.serialno
    ]
    database.query(query, values, (err,data) => {
        if (err) {
            console.log("Database Error: ", err);
            res.json(err)
        } else {
             console.log("contacts uploaded sucessfully");
             return res.json("contacts updated succesfully!!")  
        }
       
           
    })
})

app.listen(8800, () => {
    console.log("this is the homepage and it is now connected");
}) 




















