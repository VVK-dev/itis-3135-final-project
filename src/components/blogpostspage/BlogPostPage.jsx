import { Link } from "react-router"
import styles from "./blogposts.module.css"
import axios from "axios";
import { useEffect, useState } from "react";

function createLink(post) {

  return (

    <Link key={post.id} to={"/BlogPostPage/" + post.id}> <li className={styles.post}> {post.title} </li> </Link> 
  
  )
    
}

function BlogPostsPage() {

  const [postList, setPostList] = useState([]); 

  useEffect(() => {

    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(response => setPostList(response.data))
      .catch(error => alert(error));
  
  }, []);

  return (
    
    <div className={styles.postsPage}>

      <ul className={styles.postList}>

       {postList.map((post) => { return createLink(post); })}

      </ul>

    </div>

  )
}

export default BlogPostsPage