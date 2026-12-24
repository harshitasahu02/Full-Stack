const Student =()=>{
    const subject=["HTML","CSS","JS","BOOTSRAP","REACT"];
    const StudentData=[
        { name:"abc",
            subject:"html"
        },
         { name:"def",
            subject:"css"
        },

         { name:"tjk",
            subject:"js"
        },

         { name:"lmn",
            subject:"html"
        },
 
        { name:"abc",
            subject:"html"
        },



    ];
    return(
    <>
    <div>Student</div>
    <div>{subject[0]} </div>
     <div>{subject[1]} </div>
     <div>{subject[2]} </div>
     <div>{subject[3]} </div>
     <div>{subject[4]} </div>

     <ul>
        {
            StudentData.map((item,idx)=>(
                <li>
                    
                </li>
            )
        )
        }
     </ul>


</>


    );



};
export default Student