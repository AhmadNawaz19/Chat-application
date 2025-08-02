const multer = require ("multer");
const crypto = require("crypto");
const path = require("path");
const jwt = require("jsonwebtoken")


let {AllUsers, updateUserProfile} = require("../DataBase/table")

let storage = multer.diskStorage({
    destination : function(req, file, cb){
        cb(null, "./upload")
    },
    filename : function(req, file, cb){
        crypto.randomBytes(12, function(err, name){
            let fn = name.toString("hex") + path.extname(file.originalname);
            cb(null, fn)
        })
    }
});

const ifUserLogin = (req, res, next) => {
    if(!req.cookies.token) {
        res.render("home");
    }
    else{
        jwt.verify(req.cookies.token, "Secretkey",(err, decod)=>{
            if(err){
            res.send("you are hacker..")
            }else{
            req.user = decod
            }
        })
        next()
    }
};

const userProfile = (req, res) => {
    if(!req.file){
        res.send("No File are choose..")
    }else{
        AllUsers().then((users) => {
            let user = users.find((users) => users.email === req.user.email);
            console.log(user)
            if(!user){
                res.send("There is no users..")
            }else{
                updateUserProfile(req.file.filename, user.email).then(() => {
                    res.render("Chat", {user})
                })
            }
        })
    }
};


const upload = multer({storage});

module.exports = {
    upload,
    ifUserLogin,
    userProfile,
};