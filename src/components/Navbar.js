import styles from "@/styles/navbar.module.css"
import Link from "next/link"
import { useContext } from "react"
import { AuthContext } from "@/Context/AuthContext"
import { useRouter } from "next/router"
import { LuLogIn ,LuPlus , LuContact , LuLayoutDashboard} from "react-icons/lu";
import { BiLogOut } from "react-icons/bi";



export default function Navbar({setAlertMessage}){
    const router = useRouter()
    const {isAuth , setIsAuth} = useContext(AuthContext)
     
    const logOutHandler = async ()=>{
        try{
            const res = await fetch("http://localhost:3000/api/auth/logout")
            if(res.status === 200){
                setIsAuth(false)
                setAlertMessage("Logout Successfully")
                router.push('/login')               
            }
            
        }catch(error){
            console.log(error)
        }
    }


    return (
        <div className={styles.navContainer}>
            <div className="container-1">
                <nav>
                    <div>
                        {isAuth ?
                        <button className={styles.navLog} onClick={logOutHandler}><BiLogOut /> Logout</button> :
                        <Link className={styles.navLog}  href={"/login"}><LuLogIn /> Login</Link>
                        }
                    </div>
                    <div className={styles.navLinkContainer}>                        
                        <Link className={router.pathname === '/dashbord' ? styles.navActive : styles.navLink}  href={"/dashbord"}>
                            <LuLayoutDashboard />
                            <span>Dashbord</span>
                        </Link>                                                
                        <Link className={router.pathname === '/' ? styles.navActive : styles.navLink}  href={"/"}>
                            <LuContact />
                            <span>Contacts</span>
                        </Link>
                        <Link className={router.pathname === '/add-contacts' ? styles.navActive : styles.navLink}  href={"/add-contacts"}>
                            <LuPlus />
                            <span>Add Contact</span>
                        </Link>
                    </div>
                </nav>
            </div>
        </div>
    )
}