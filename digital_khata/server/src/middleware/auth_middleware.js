const dotenv = require('dotenv');
dotenv.config();

const authenticateStaff = (req, res, next) => {
    const secretKey = req.headers['x-api-key'];
    if(secretKey && secretKey == process.env.API_KEY){
        res.status(200).json({message:"Staff account"});
        console.log("Staff Authenticated");
        next();
    } else {
        res.status(400).json({message:"Not a Staff account"});
        console.log("Staff not Authenticated");
    }
};

module.exports = authenticateStaff;