import { Link } from "react-router"
import styles from "./Header.module.css"
import { useAuth, useUsername } from "../AuthWrapper/AuthContext"
import { useState } from "react";

function Header() {

    const username = useUsername();

    const {logout} = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(open => !open);

    return (

        <header className={styles.header}>
            
            <h1 className= {styles.headerNameplate}> My Blog </h1>

            <ul className={`${styles.bodyHeaderNavBar} ${menuOpen ? styles.active : ""}`}>

                <Link to="/" className={styles.navBarLink}> 
                    
                    <li  className= {styles.navBarButton}>
                            
                        <span> Home </span>

                    </li>

                </Link>

                <Link to="/BlogPostPage" className={styles.navBarLink}> 
                    
                    <li  className= {styles.navBarButton}>
                            
                        <span> Posts </span>

                    </li>
                    
                </Link>

                <Link to="/Contact" className={styles.navBarLink}> 
                    
                    <li  className= {styles.navBarButton}>
                            
                        <span> Contact </span>

                    </li>
                    
                </Link>

                <Link to={username ? "/" : "/Login"} className={styles.navBarLink}> 
    
                    <li className= {styles.navBarButton} onClick={logout}>

                        <span> <i className={username ? "fa-solid fa-user" : "fa-regular fa-user"}></i> {username ? "Log Out" : "Log In"} </span>

                    </li>

                </Link>

            </ul>

            <div className={styles.menu} onClick={toggleMenu}>

                <span className={styles.menuBar}/>
                <span className={styles.menuBar}/>
                <span className={styles.menuBar}/>

            </div>


        </header>

    )

}

export default Header