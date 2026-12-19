const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const path = require('path');
const mime_types = require('../config/mime_types');

router.get("/",async (req,res) => {
    const {filter = "All Files",search} = req.query;
    try{
        let query = "Select * from files";
        let conditions = [];
        let params = [];

        if(search && search.trim()){
            conditions.push("(title like ? OR filename like ?)");
            const searchParam = `%${search.trim()}%`;
            params.push(searchParam,searchParam);
        }
        if(filter !== "All Files"){
            const mimeTypes = mime_types[filter.toLowerCase()];

            if(!mimeTypes){
                return res.status(400).json({
                    message:"Invalid MimeType"
                })
            }



            const placeholders = mimeTypes.map(() => "?").join(", ");
            conditions.push(`mime_type IN (${placeholders})`);
            params.push(...mimeTypes);
        }
        if(conditions.length > 0){
            query += " Where " + conditions.join(" AND ");
        }
        
        let [record] = await pool.query(query,params);

        return res.status(200).send(record);
    }
    catch(err){
        console.error(err);

        return res.status(500).json({
            message:"Internal server error"
        })
    }
})

router.get( "/:id" , async (req,res) => {
    try{
        const id = req.params.id;
        const isArtwork = req.query.artwork === "true";
        const isDownloadable = req.query.download === "true";

        const [record] = await pool.query(`
            Select * from files where id = ?    
        `,[id]);
        console.log(record);

        if(record.length === 0){
            return res.status(404).json({
                message:"File not found"
            })
        }

        const file = isArtwork ? record[0].artwork_path : record[0].file_path;
        const filepath = file;
        if(!file){
            return res.status(404).json({
                message: isArtwork ? "Artwork not found" : "File not found"
            })
        }

        if(isDownloadable && !isArtwork){
            return res.download(filepath,`${path.parse(record[0].filename).name}${path.extname(record[0].file_path)}`,(err) => {
                console.error(err);
                if(!res.headersSent){
                    return res.status(500).json({
                        message:"Internal server error"
                    })
                }
            })
        }

        return res.sendFile(file,(err) => {
            if(err){
                console.error(err);

                if(!res.headersSent){
                    return res.status(500).json({
                        message:"Internal server error"
                    })
                }   
            }
        });

    }
    catch(err){
        console.error("Error while retrieving data:", err);

        return res.status(500).json({
            message:"Internal server error"
        })
    }
})

module.exports = router;