const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const path = require('path');


router.get("/",async (req,res) => {
    const queryParams = req.query.search;
    try{
        if(queryParams){
            const search = `%${queryParams}%`;
            const [record] = await pool.query(
                `Select * from files where title LIKE ? or filename LIKE ?`,
                [search,search]
            )

            return res.send(record);
        }
        const [record] = await pool.query(`Select * from files`);

        if(record.length === 0){
            return res.status(200).json([])
        }

        return res.send(record);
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