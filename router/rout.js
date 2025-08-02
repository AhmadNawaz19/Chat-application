const express = require("express");
const app = express()
const bcrypt = require("bcrypt");

let {AllUsers,InsertUserToDatabase} = require("../DataBase/table")
let {creatToken} = require("./token");

const logout = (req, res) => {
    res.clearCookie("token");
    res.send("logout")
};

const gethome = (req, res) => {
    if(!req.cookies.token) return  res.render("home")
    AllUsers().then((users) => {
        let user = users.find((users) => users.email === req.user.email)
        if(!user) {
            res.render("home")
        } else { 
            res.render("Chat", {user})
        }
    })
};

app.get("/Chat", (req, res) => {
    res.render("Chat")
})

const SignUser = (req, res) => {
    let {username, email, password } = req.body;

    AllUsers().then((users) => {
        let user = users.find((users) => users.email === email);
        if(user){
            res.send("Email Already Exist...")
        }else{
            bcrypt.hash(password, 10, (err, hash) => {
                InsertUserToDatabase(username, email, password=hash, "default.webp").then(() => {
                    res.redirect("/Chat")
                })
            })
        }
    })
    let token = creatToken(email)
    res.cookie("token", token)
};

const LoginUser = (req, res) => {

    let {email, password} = req.body;

    AllUsers().then((users) => {
        let user = users.find((users) => users.email === email);

        if(!user){
            res.send("Something wrong draw...")
        }else{
            bcrypt.compare(password, user.password, (err, result) => {
                
                if(!result){
                    res.send("Incorect Passowrd..")
                }else{
                    let token = creatToken(email);
                    res.cookie("token", token);
                    res.render("Chat",{user})
                }
            })
        }
    })
};

const contentPage = (req, res) => {
    let token = req.cookies?.token;
    if(!token){
        res.render("home")
    }else{
        AllUsers().then((users) => {
            let user = users.find((users) => users.email === req.user.email)
            res.render("content", {user})
        })
    }
};


module.exports = {
    logout,
    gethome,
    SignUser,
    LoginUser,
    contentPage,
};