// we need to set up a server instance of express so that we can use aka import express
const { prototype } = require("events")
const express = require("express")
const morgan = require("morgan")
//variable to start the server
const app = express()
const path = require('path')
app.use(morgan("dev"))
//serve static html files in a folder
app.use(express.static("public"))

//we often use data in express and not send full webpages.. lets see an example of this
//lets send json to the front end
const user = {
    name: "Adam Samadifard",
    username: "asamadifard1"
}

//say you want to reject a user from your website if they don't match a certain username. middleware can check these things before passing them to another route

//we can use params to grab url params and check them against routes

app.param("username", (req,res,next,username) =>{
    if(username ==="asamadifard1"){
        req.user = {name: "Adam Samadifard", username: username}
    }
    else{
        req.user = {name: "Invalid Access", username: username}
    }
    next()
})

app.get("/", (req,res) =>{
    res.sendFile(path.join(__dirname, 'public', 'public/hello.html'))
})

app.get("/jsontest",(req,res) =>{
    res.json(user)
})

//url encode to false (I want to see the url req and its data)
app.use(express.urlencoded({extended: false}))
//often we are responding to requests of a certain url and either sending data, or sending html with modifyied data


//create routes for api calls and requests
//a route is a url that a http method that is tied/bind to function

app.get("/hello",(req, res) =>{
    res.send("<h1>Hello, Express</h1>")

})

app.get("/goodbye", (req,res) =>{
    res.send("<h1>See ya</h1>")
})

app.get("/queryex", (req,res) =>{
    const html=
    `<h1>Hello, ${req.query.name}!</h1> You are ${req.query.age} years old.</p>`
    res.send(html)
})

app.post("/add_backend", (req,res) =>{
    const html=
    `<h1>Hello, ${req.body.name}!</h1> <p>You are ${req.body.age} years old.</p>`
    res.send(html)
})

//we want to grab a single item from a list of items.. or a single user from a list of users
//usually in apis /posts would mean all the posts in a db /posts/1 means the first post
//in other words, the number after /posts/* will change depending on the id we are looking for in our DB
//generate dynamic web pages
//grab a specific user from a list of users in a databasee
app.get("/users/:username", (req,res) =>{
    const username= req.params.username
    res.send("<h1>Profile for "+ username +" </h1>")
    //pseudo for db call
    //find user in db where user.username = username
})

app.get("/users/:username", (req,res) =>{
    res.send("<h1>Profile for "+ req.user.name +"</h1>")
})

const PORT = process.env.PORT || 3000

//start the web server on a port 
app.listen(PORT, () =>{
    console.log("listening")
})