const cookiepareser = require("cookie-parser");
const express = require("express");
const path = require("path");
const app = express();

const http = require("http");
let server = http.createServer(app)
const io = require("socket.io")(server)

app.set("view engine", "ejs");
app.use(express.static("views"));
app.use(express.static("upload"));
app.use(express.static(path.join(__dirname, "./upload")));
app.use(express.static(path.join(__dirname, "./views")));

app.use(cookiepareser())
app.use(express.urlencoded({extended:true}));


const {
    upload,
    ifUserLogin,
    userProfile,
} = require("./router/fileupload");

const {
    logout,
    gethome,
    SignUser,
    LoginUser,
    contentPage,
} = require("./router/rout");

app.get("/", ifUserLogin, gethome);
app.get("/logout", logout);
app.post("/signup", SignUser);
app.post("/login", LoginUser);
app.get("/content", ifUserLogin, contentPage);
app.post("/profileUpoad",upload.single("img"),ifUserLogin, userProfile );


let OpenSockets = new Set()

io.on("connection", (socket) => {
    OpenSockets.add(socket.id)
    io.emit('total-socket',OpenSockets.size)

    socket.on("disconnect", () => {
        OpenSockets.delete(socket.id)
        io.emit('total-socket',OpenSockets.size)
    })

    socket.on("messege", (data) => {
        io.emit('messeges', data)
    })

    socket.on("feedback", (data) => {
        io.emit("feedback", data)
    })

})



server.listen(8000)