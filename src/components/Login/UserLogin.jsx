import React, { useState } from "react";
import styles from "./Login.module.css";
import { useAuth } from "../AuthWrapper/AuthContext";
import { useNavigate } from "react-router";

function UserLogin(){

    const goto = useNavigate();

    const {login} = useAuth();

    const [userCredentials, setUserCredentials] = useState({

        username:"",
        password: "" 

    });

    const submitLogIn = (e) => {

        e.preventDefault();

        if(userCredentials.username.length > 0 && userCredentials.password.length > 0){

            login(userCredentials.username);

            goto("/");

        } else {

            alert("Username and password must be > 1 character long.")
            
        }
        
    }

    return(

        <div className={styles.logInPage}>

            <h1 className={styles.heading}> Log in to your account </h1>

            <form onSubmit={(e) => submitLogIn(e)} className={styles.logInForm}>

                <div className={styles.logInField}>

                    <span>Username: </span><input type="text"value={userCredentials.username} onChange={(e) => {setUserCredentials({...userCredentials, username: e.target.value})}} className={styles.logInEntry}/>

                </div>
                
                <div className={styles.logInField}>

                    <span>Password: </span><input type="password"value={userCredentials.password} onChange={(e) => {setUserCredentials({...userCredentials, password: e.target.value})}} className={styles.logInEntry}/>

                </div>
                
                <button type="submit" className={styles.logInSubmitButton}>Log In</button>

            </form>

        </div>

    )

}


export default UserLogin;