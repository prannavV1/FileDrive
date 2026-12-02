const express = require('express');
const router = express.Router();
const fs = require('fs');
const pool = require('../config/db');

router.delete("/:id",async (req,res) => {
    let oldFilepath;
    let newFilepath;
    let Deletion = false;
    let renamed = false;
    let fileRemoved = false;
    try{
        const id = req.params.id;
        const fileInfo = await pool.query(`
            Select * from files where id = ?
        `,[id]);

        if(fileInfo[0].length === 0){
            return res.status(404).json({
                message:"File Not Found"
            })
        }

        oldFilepath = fileInfo[0][0].file_path;

        newFilepath = `${oldFilepath}-deleting`;

        await fs.promises.rename(oldFilepath,newFilepath);

        renamed = true;

        let [result] = await pool.query(`
            Delete from files where id = ?
        `,[id]);

        if(result.affectedRows !== 1){
            throw new Error("Deletion failed");
        }

        Deletion = true;
            
        await fs.promises.unlink(newFilepath);

        fileRemoved = true;

        return res.status(200).json({
            message:"File deleted successfully"
        })
    }
    catch(err){
        console.log("Error code: ",err.code);
        console.log("Error message: ",err.message);
        
        if(!Deletion && renamed){
            try{
                await fs.promises.rename(newFilepath,oldFilepath);
                console.log("File restored successfully");
                return res.status(500).json({
                    message:"File Deletion failed"
                })
            }
            catch(rollbackErr){
                console.error("Error occurred while cleaning up: ",rollbackErr);
            }
        }

        if(!Deletion && !renamed){
            return res.status(500).json({
                message:"File deletion Failed"
            })
        }

        if(!fileRemoved){
            return res.status(500).json({
                message:"Failed to delete file from our systems"
            })
        }
        console.log("Rename file: ",newFilepath);

        return res.status(500).json({
            message:"Internal server error"
        })
    }
})

module.exports = router;