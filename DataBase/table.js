const sql = require("mysql");

const connection = sql.createConnection({
    host : "localhost",
    user : "root",
    password : "root123",
    database : "ahmad"
});

const AllUsers = () => {
    let query = " select * from users";
    return new Promise ((resolve, reject) => {
        connection.query(query,(err, result) => {
            resolve(result)
        })
    })
}

const InsertUserToDatabase = (username, email, password, profile) => {
    let query = "insert into users value(?, ?, ?, ?)";
    return new Promise((resolve, reject) => {
        connection.query(query, [username, email, password, profile], (err, result) => {
            resolve(result)
        })
    })
}

let query = "update users set profile = ? where email = ?"
const updateUserProfile = (userProfile, email) => {
   return new Promise ((resolve, reject) => {
    connection.query(query, [userProfile, email], (err, result) => {
        resolve(result)
    })
   })
}

module.exports = { 
    AllUsers,
    InsertUserToDatabase,
    updateUserProfile
}
