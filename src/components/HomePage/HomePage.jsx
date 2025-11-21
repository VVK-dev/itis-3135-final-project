import React from "react";
import styles from "./HomePage.module.css"
import { useUsername } from "../AuthWrapper/AuthContext";
import { Link } from "react-router";

function HomePage(){

    const user = useUsername();

    return(

        <div className={styles.heading}>

            {user ?

                <div>
                    
                    <h1 className={styles.headingHero}> Welcome {user}. </h1>
                
                </div>

                :

                <div>
                    
                    <h1 className={styles.headingHero}> Welcome. </h1>
                
                </div>

            }

                            
            <h1 className={styles.headingSummary}> Visit the {<Link to="/BlogPostPage" className={styles.headingLink}>posts</Link>} page to check out the latest posts. {<Link to="/Contact" className={styles.headingLink}>Contact me</Link>} if you have any problems, or if you just wanna chat! </h1>

        </div>

    )

}

export default HomePage;