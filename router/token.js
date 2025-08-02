let jwt = require("jsonwebtoken");

function creatToken (email) {
    return jwt.sign({
        email
    },
    'Secretkey'
)
}

module.exports = {
    creatToken
}