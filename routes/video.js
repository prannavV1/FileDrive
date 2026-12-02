const express = require('express');
const router = express.Router();
const {pipeline} = require('node:stream/promises');
const fs = require('fs');
const pool = require('../config/db');

router.get('/',async (req,res) => {
    try{
        const [video] = await pool.query('Select * from videos');
        res.json(video);
    }
    catch(err){
        console.error("Error" + err);
        res.status(500).json({message : "Internal server error"});
    }
})

router.get('/:id/stream' , async (req,res) => {
    try{
        const id = req.params.id;
        const [record] = await pool.execute('Select * from files where id = ?',[id]);
        if(record.length === 0){
            return res.status(404).json({
                message:"File not found"
            });
        }
        try{
            await fs.promises.access(record[0].file_path);
        }
        catch(err){
            return res.status(404).json({
                message:"Video not found"
            })
        }
        const range = req.headers.range;
        
        if(!range){
            res.writeHead(200,{
                'Content-Length': record[0].file_size,
                'Content-Type': record[0].mime_type,
                'Accept-Ranges': 'bytes'
            })

            const videoStream = fs.createReadStream(record[0].file_path);
            await pipeline(videoStream,res);
            return;
        }

        const value = range.split('=')[1].split('-');
        
        const start = Number(value[0]);
        let end;
        if(value[1] === ""){
            end = Number(record[0].file_size - 1);
        }
        else{
            end = Number(value[1]);
        }
        if(start < 0 || end < start || end > record[0].file_size - 1 || start > record[0].file_size - 1){
            res.set('Content-Range',`bytes */ ${record[0].file_size}`);

            return res.status(416).json({
                message:"Unstreamable data"
            });
        }
        res.writeHead(206,{
            "Content-Range":`bytes ${start}-${end}/${record[0].file_size}`,
            "Accept-Ranges":"bytes",
            "Content-Length":end - start + 1,
            "Content-Type":record[0].mime_type
        })
        const videoStream = fs.createReadStream(record[0].file_path,{start:start,end:end});

        await pipeline(videoStream,res);
    }
    catch(err){
        if(err.code === "ERR_STREAM_PREMATURE_CLOSE" && (err.destroyed || err.aborted)){
            console.error("Client cancelled the request");
            return;
        }

        console.error("Error Code: ",err.code);
        console.error("Error message: ",err.message);

        if(!res.headersSent){
            return res.status(500).json({
                message:"Internal server error"
            });
        }
    }
})

module.exports = router;