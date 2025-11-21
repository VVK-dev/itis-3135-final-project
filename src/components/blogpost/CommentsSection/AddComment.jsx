import { useState } from "react";
import styles from "./Comment.module.css"
import axios from "axios";
import { Link, useParams } from "react-router";
import { useUsername } from "../../AuthWrapper/AuthContext";

function BlogAddComment({SetCommentList}){

  const params = useParams();

  const user = useUsername();

  const [newComment, SetNewComment] = useState({

    name: user,
    body: ""

  });

  const addComment = async (comment) => {

    try {

      const response = await axios.post(`https://jsonplaceholder.typicode.com/posts/${params.post_id}/comments`, comment);

      SetCommentList((oldCommentList) => [...oldCommentList, response.data]);
    
    } catch (error) {
    
      alert(error);
    
    }

  };

  return(

    <div>

      {user ? 
      
        <form className= {styles.addcomment} onSubmit={(e) => {
            
          e.preventDefault();

          if(newComment.body.length > 0){

            addComment(newComment);

            //clean comment form

            SetNewComment({...newComment, body: ""})

          } else { alert("Message must be > 1 character long.") }

          }}>

          <textarea name="enterComment" id="userComment" placeholder="Write a comment..." value={newComment.body}
          onChange={(e) => {SetNewComment({...newComment, body: e.target.value})}} className={styles.inputField} required/>

          <button className={styles.commentButton} type="submit"> Add a comment </button>

        </form>

        :

        <div className={styles.cannotComment}>

          <Link to="/Login" className={styles.cannotCommentLink}>Log in to add a comment</Link>

        </div>
    
      }

    </div>
  )
  
}

export default BlogAddComment