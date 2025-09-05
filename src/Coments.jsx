import { useState } from "react";
import './comment.css';
import CommentsForm from "./commentsForm";
export default function Comments(){
    let [comment,setComments] = useState([
    {
        
        username:"@ah",
        remark:"Great Job !",
        rating: 5,

    }
]);

    let addNewComment = (comment)=>{
        setComments((currComment)=>{
            return [...currComment,comment];
        });
    }

    return (
    <div>
        <h3>All Comments !</h3>
        {comment.map((comment,idx)=>(
        <div className="comment" key={idx}>
                 <span>{comment.remark}</span>
                 <span>(Rating = {comment.rating})</span>
                 <p>{comment.username}</p>
        </div>
         ))}
        <CommentsForm addNewComment={addNewComment}/>
    </div>
    );
}