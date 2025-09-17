const jwt = require('jsonwebtoken');

const SECRET = "mySecretKey"

// Function to create and sign a JWT
function createJWT(SECRET) {
    const payload = {
        userId: 123,
        username: 'example',
    };

    const token = jwt.sign(payload, SECRET);

    return token
}

token = createJWT(SECRET);
//console.log('JWT Token: ', token);

// Fuction to verify a JWT
function verifyJWT(token, SECRET) {
   

    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) {
            console.error("JWT Verification Failed:", err.message);
        } else {
            console.log("JWT Verified. Decoded: ", decoded);
        }
    });
}

const jwtTokenToVerify =token

verifyJWT(jwtTokenToVerify, SECRET)

//Function to decode a JWT
function decodeJWT(token) {
    const decoded = jwt.decode(token);

    console.log("Decoded JWT: ", decoded)
}

const jwtToken = token;

decodeJWT(jwtToken)