import React from 'react'
import { IoHome } from "react-icons/io5";
import { FaPhoneFlip } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { useState } from 'react';
import { useEffect } from 'react';
import { getCategories } from '../../utils';
import { useNavigate } from 'react-router-dom';
import { IoSearchOutline } from "react-icons/io5";

export const Home = () => {

    const [categories, setCategories] = useState([])
    
    const [word, setWord] = useState("") 

    const navigate = useNavigate()

    useEffect(()=>{
        getCategories(setCategories)
    },[])

    console.log(categories);
    
    const handleSubmit = (e) => {
        e.preventDefault()
        navigate("/search/"+word)
    }

  return (
    <div className='container'>
        <div className="header">
            <IoHome size={24} onClick={()=>navigate("/")} />
            <form action="" onSubmit={handleSubmit} className='form'>
                <input type="text" name="" value={word} onChange={(e)=>setWord(e.target.value)} id="" />
                <button><IoSearchOutline size={24}/></button>
            </form>
        </div>
        <h1 className='cegnev'>Nevenincs Bt.</h1>
        <div className="content">
            <h3>Vetőmagok - Mindenféle, minden mennyiségben</h3>
            <p>Válasszon az alábbi termék kategóriából:</p>
            {categories&&categories.map((obj)=>(
                <h1 className='categ' onClick={()=>navigate("/flowersbycateg/"+obj.id)}>{obj.nev}</h1>
            ))}
        </div>
        <div className="footer">
            <h3>Kapcsolat:</h3>
            <FaPhoneFlip size={24} />
            <p>06-70/111-111</p>
            <MdOutlineEmail size={24}/>
            <p>nevenincsbt@gmail.com</p>
        </div>
    </div>
  )
}
