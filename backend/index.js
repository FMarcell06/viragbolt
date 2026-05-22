import express from "express"
import mysql from "mysql2"
import cors from "cors"
import { configDB } from "./configDB.js"

const db=mysql.createConnection(configDB)
const app=express()
app.use(cors())
app.use(express.json())
const port = 8000

app.get("/api/categories",(req,resp)=>{
    const sql = "SELECT id, nev from kategoriak order by 2 asc"
    db.query(sql,(err,res)=>{
        if(err){
            console.log(err);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else{
            resp.status(200).send(res)
        }
    })
})

app.get("/api/flowersbycateg/:categId",(req,resp)=>{
    const {categId} = req.params
    const sql = "SELECT aruk.id, kategoriak.nev as kategnev, aruk.nev, aruk.leiras,aruk.keszlet,aruk.ar,aruk.kepUrl FROM aruk,kategoriak WHERE aruk.kategoriaId = kategoriak.id and aruk.kategoriaId = ?"
    const values=[categId]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({error:"Nincs ilyen kategória!"})
        }
        return resp.status(200).send(res)
    })
})


app.get("/api/search/:searchedWord",(req,resp)=>{
    const {searchedWord} = req.params
    const sql = "SELECT kategoriak.nev as kategnev, aruk.nev, aruk.leiras, aruk.keszlet, aruk.ar, aruk.kepUrl FROM aruk, kategoriak WHERE aruk.kategoriaId = kategoriak.id and aruk.nev like ?;"
    const values=[`%${searchedWord}%`]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({error:"A keresés nem eredményezett találatot!"})
        }
        return resp.status(200).send(res)
    })
})

app.get("/api/flowers/:id",(req,resp)=>{
    const {id} = req.params
    const sql = "SELECT kategoriak.nev as kategnev, aruk.nev, aruk.leiras, aruk.keszlet, aruk.ar, aruk.kepUrl FROM aruk, kategoriak WHERE aruk.kategoriaId = kategoriak.id and aruk.id = ?;"
    const values=[id]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({error:"A keresés nem eredményezett találatot!"})
        }
        return resp.status(200).send(res)
    })
})

app.put("/api/flowers/:id/:szam",(req,resp)=>{
    const {id,szam} = req.params
    const sql = "UPDATE aruk set keszlet = ? WHERE id = ?"
    const values = [szam,id]
    db.query(sql,values,(err,res)=>{
        if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.affectedRows==0){
            return resp.status(400).json({error:"A virág nem található!"})
        }else{
            return resp.status(200).send(res)
        }
    })
})

app.delete("/api/flowers/:id",(req,resp)=>{
    const {id} = req.params
    const sql = "DELETE from aruk where id = ?"
    const values = [id]
    db.query(sql,values,(err,res)=>{
        if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.affectedRows==0){
            return resp.status(404).json({error:"A virág nem található!"})
        }
        return resp.status(200).json({msg:"Sikeres törlés!"})
    })
})


app.listen(port,()=>console.log(`server listening on port:${port}`))