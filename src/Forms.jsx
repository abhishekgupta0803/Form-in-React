import { useState } from "react";
export default function Forms(){

    let [formsData,setForms] = useState({

        userName:"",
        FullName:"",
        password:"",

    });



    let handelUserName = (event)=>{
        
        setForms((curdata)=>{
            return {...curdata,[event.target.name]:event.target.value};
        });
    }

    let handelSubmit = (event) =>{
        event.preventDefault();
        setForms({

            userName:"",
            FullName:"",
            password:"",
        });
    }

    return(

        <form onSubmit={handelSubmit}>
            <label htmlFor="userName">Enter Your Name</label>
            <input type="text"  placeholder="UserName" id="userName"  value={formsData.userName} onChange={handelUserName} name="userName" />
            <br /><br />

            <label htmlFor="FullName">Enter Your FullName</label>
            <input type="text"  placeholder="FullName" id="FullName"  value={formsData.FullName} onChange={handelUserName} name="FullName" />
            <br /><br />

            <label htmlFor="password">Enter Your Password</label>
            <input type="password"  placeholder="Password" id="password"  value={formsData.password} onChange={handelUserName} name="password" />
            <br /><br />
            <button>Submit</button>
        </form>
        
    );
}