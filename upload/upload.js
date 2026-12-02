const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const pool = require('../config/db');
const mm = require('music-metadata');
const fs = require('fs');
const extensionMap = require("./artWorkExtensionMap");
const mime_types = require("../config/mime_types");

const storage = multer.diskStorage({
    destination: (req,file,cb) => {
        cb(null,path.join(__dirname,'..','uploads','files'));
    },
    filename: (req,file,cb) => {
        const uniquename = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`
        cb(null,uniquename);
    },
})

const fileFilter = (req,file,cb) => {
    if(Object.values(mime_types).some(array => array.includes(file.mimetype))){
        cb(null,true);
    }
    else{
        cb(new Error("This file Type not supported"),false);
    }
}

const upload = multer({
    storage,
    limits:{
        fileSize : 10000 * 1024 * 1024
    },
    fileFilter,
})

router.post('/', upload.array('file',10) , async (req,res,next) => {
    let connection;
    let transactionStarted = false;
    let transactionCommited = false;
    let generatedArtPaths = [];
    try{
        if(!req.files || req.files.length === 0){ 
            return res.status(400).json({
                message:"File not uploaded"
            });
        }

        connection = await pool.getConnection();

        await connection.beginTransaction();
        transactionStarted = true;

        const insertIds = [];
        for(const file of req.files){
            const {originalname,filename,path:filepath,mimetype,size} = file;
            let artPath = null;
            if(file.mimetype.startsWith("audio/")){
                const artMetaData = await mm.parseFile(file.path);
                const artWork = artMetaData.common.picture?.[0];
                
                const defArtPath = path.join(__dirname,"..","uploads","artwork",'default.jpg');

                if(artWork && extensionMap[artWork.format]){
                    const extension = extensionMap[artWork.format];
                    const artworkName = `${path.parse(file.filename).name}_artwork${extension}`;
                    
                    artPath = path.join(__dirname,"..","uploads","artwork",artworkName);
                    await fs.promises.writeFile(artPath,artWork.data);
                    generatedArtPaths.push(artPath);
                }
                else{
                    artPath = defArtPath;
                }                
            }
            const [entry] = await connection.query(
                `
                Insert into files
                (title,filename,file_path,mime_type,file_size,artwork_path)
                Values (?,?,?,?,?,?)
                `,
                [path.parse(originalname).name,filename,filepath,mimetype,size,artPath]
            );
            insertIds.push(entry.insertId);
        }

        await connection.commit();
        transactionStarted = false;
        transactionCommited = true;

        return res.status(200).json({
            message: "File uploaded successfully",
            fileIds: insertIds
        });

    }
    catch(err){
        console.error("File upload failed:", err);

        if(!transactionCommited){    
            if(connection && transactionStarted){
                try{
                    await connection.rollback();
                }
                catch(rollbackErr){
                    console.error("Transaction rollback failed:", rollbackErr);
                }
            }

            for(const artPaths of generatedArtPaths){
                try{
                    await fs.promises.unlink(artPaths);
                }
                catch(rollbackErr){
                    console.error("Rollback error: " , rollbackErr);
                }
            }

            if(req.files){
                for(const file of req.files){
                    try{
                        await fs.promises.unlink(file.path);
                    }
                    catch(cleanUpErr){
                        console.error("Error occurred while cleaningUp",cleanUpErr);
                    }
                }
            }
        }
        return next(err);
    }
    finally{
        if(connection){
            connection.release();
        }
    }
})
module.exports = router;