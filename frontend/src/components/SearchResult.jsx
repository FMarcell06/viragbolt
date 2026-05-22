import React from 'react'
import { IoHome } from "react-icons/io5";
import { FaPhoneFlip } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getFlowersBySearch } from '../../utils';

export const SearchResult = () => {
    const {searchedWord} = useParams()
    const [flowers, setFlowers] = useState([])
    const [word, setWord] = useState("") 

    const navigate = useNavigate()

    useEffect((obj)=>{
        getFlowersBySearch(setFlowers,searchedWord)
    },[])

    const handleSubmit = (e) => {
        e.preventDefault()
        navigate("/search/"+word)
    }

    console.log(flowers);
    
  return (
        <div className='container'>
            <div className="header">
                <IoHome size={24} onClick={()=>navigate("/")}/>
            <form action="" onSubmit={handleSubmit} className='form'>
                <input type="text" name="" value={word} onChange={(e)=>setWord(e.target.value)} id="" />
                <button><IoSearchOutline size={24}/></button>
            </form>
            </div>
        <h1 className='cegnev'>Nevenincs Bt.</h1>
        <div className="viragok">
            {
                flowers&&flowers.length==0?
                <div>
                    <h1 className='kategnev'>A keresett kifejezésre: <span>{searchedWord}</span> nincs találat</h1>
                </div>

                :
                <div>
                                <h1 className='kategnev'>Találatok a kifejezésre: <span>{searchedWord}</span></h1>
            {flowers&&flowers.map((obj)=>(
                <div key={obj.id} className="virag">
                    <img src={obj.kepUrl}  alt="" className='kep' />
                    <div className='info'>
                        <h3>{obj.nev}</h3>
                        <p>{obj.leiras}</p>
                        <div className='adatok'>
                            <p>Raktáron:{obj.keszlet} db</p>
                            <p>Ár:{obj.ar} ft</p>
                        </div>
                    </div>
                </div>
            ))}
                </div>

            }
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
