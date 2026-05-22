import axios from "axios";

const baseUrl = "http://localhost:8000"

export const getCategories = async (setCategories) => {
    const resp = await axios.get(baseUrl+"/api/categories")
    setCategories(resp.data)
}

export const getFlowersByCateg = async (setFlowers,categId) => {
    const resp = await axios.get(baseUrl+"/api/flowersbycateg/"+categId);
    setFlowers(resp.data)
}

export const getFlowersBySearch = async (setFlowers,searchedWord) => {
    const resp = await axios.get(baseUrl+"/api/search/"+searchedWord)
    setFlowers(resp.data)
}