const express = require('express');
const upload = require('./upload/upload');
const Delete = require('./routes/delete');
const get = require('./routes/get');
const cors = require('cors');
const app = express();
const videoRouter = require('./routes/video');
require('dotenv').config()

const corsOptions = {
    origin:process.env.CLIENT_URL,
    methods:["GET","POST","DELETE"],
}
app.use(cors(corsOptions));

const PORT = process.env.PORT || 3000;

app.use('/api/files/videos',videoRouter);

app.use('/api/files',get);

app.use('/api/files/upload',upload);

app.use('/api/files/delete',Delete);

app.use((err,req,res,next) => {
    if(res.headersSent){
        return next(err);
    }
    if(err.code === "LIMIT_FILE_SIZE"){
        return res.status(413).json({
            message:"File size should be less than 500MB"
        })
    }

    if(err.code === "LIMIT_UNEXPECTED_FILE"){
        return res.status(400).json({
            message:"Unexpected file field or maximum of 10 files exceeded"
        })
    }

    if(err.message === "This file Type not supported"){
        return res.status(415).json({
            message:"Unsuppported file type"
        })
    }

    if(err.code === "MISSING_FIELD_NAME"){
        return res.status(415).json({
            message:"Specify Field name"
        })
    }

    console.error("Unhandled error",err);

    return res.status(500).json({
        message:"Internal server error"
    })
})

app.listen(PORT,'0.0.0.0',() => {
    console.log(`server is listening through Port No: ${PORT}`);
})