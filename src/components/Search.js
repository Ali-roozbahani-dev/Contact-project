import { useState } from "react"
import styles from "@/styles/search.module.css"
import { LuSearch} from "react-icons/lu";


export default function Search ({setFilterItem , searchHandler , sourceContacts , setLiveContacts}){
    const [activeFav , setActiveFav] = useState(false)    

    const changeHandler = (e)=>{
        const {name , value} = e.target
        setFilterItem((prev)=> {
            return { ...prev , [name] : value }
        })
    }

    const favFilterHandler = ()=>{
        if(activeFav){
            setLiveContacts(sourceContacts)
            setActiveFav(false)       
        }else{
            setActiveFav(true)
            const filteredFav = sourceContacts.filter((contact)=> contact.favorite === true)
            setLiveContacts(filteredFav)
        }
    }
    

    

    return (
        <div className={styles.searchContainer}>
            <div>
                <input  
                    className={styles.searchInp}       
                    onChange={changeHandler}
                    onKeyDown={(e)=> e.key === "Enter" && searchHandler()}
                    type="search"
                    name="search" 
                    id="search" 
                    placeholder="enter a first name or last name"
                    />                    
                <select onChange={changeHandler} name="gender" id="gender" className={styles.searchSelect}>
                    <option value="">All</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
                <button className={styles.searchBtn} onClick={searchHandler}> 
                <LuSearch /> <span>Search</span> 
                </button>
            </div>
            
            <button 
            onClick={favFilterHandler}
            className={`rounded-md shadow-[0_0_10px_#bfbfbf] px-4 py-2 ${activeFav ? "bg-red-500 text-white font-bold" : ""}`}>
                Favoriets
            </button>
        </div>
)
}