import { useState } from "react";
import { useFormik } from 'formik';
export default function CommentsForm({addNewComment}){

    // let [formData, setForms] = useState({

        // username:"",
        // remark:"",
        // rating:"",

    // });

    const validate = values => {
        const errors = {};
        if (!values.username) {
          errors.username = 'Valid UserName ';
        } else if (values.username.length > 15) {
          errors.username = 'Valid Username';
        }
      
        return errors;
      };

    //formik use

    const formik = useFormik({
        initialValues: {
            username: '',
            remark: '',
            rating: '',
        },
        validate,
        onSubmit: values => {
          alert(JSON.stringify(values, null, 2));
        },
      });

    // let updateForms = (event) =>{
        // setForms((curr)=>{
            // return {...curr,[event.target.name]:event.target.value}
        // })
    // }

    // let submitDefault = (event)=>{

        // event.preventDefault();
        // addNewComment(formData);

        // setForms({
            // 
            // username:"",
            // remark:"",
            // rating:"",
        // })

    // }

    return (
        <div>
            <h4>Give a Comment !</h4>
            <form  onSubmit={formik.handleSubmit}>
                <input type="text" placeholder="username" name="username"  value={formik.values.username}  onChange={formik.handleChange}/>
                {formik.errors.username ? <div style={{color:"red"}}>{formik.errors.username}</div> : null}
                <br /><br />
                <textarea placeholder="Add new remark" name="remark"  value={formik.values.remark}  onChange={formik.handleChange}>Add Remark</textarea>
                <br /><br />
                <input type="number" min={1} max={5} placeholder="rating" name="rating"  value={formik.values.rating}  onChange={formik.handleChange}/>
                <br /><br />
                <button type="submit">Add Comment</button>
            </form>
        </div>
    );
}