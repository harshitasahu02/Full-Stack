function login(){
    const un=document.getElementById("userName").value.trim();
    const ps=document.getElementById("password").value;

    console.log(un,ps);
}

const loginForm =document.getElementById("loginForm");

loginForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    console.log("formsubmmitted");

    const loginFormData=new FormData(loginForm);

    const UN=formData.get("userName");
    const PS=formData.get("password");

    console.log(UN,PS);

    loginFormData.forEach((value))

})
 const student=[
{
    name:"harshita",
    age:18,
    gender:"female",
    roll:1,
    projects:[{projectname:"acd",timeline:2, role:"xyz"} ],
  },
  {
    name:"siya",
    age:20,
    gender:"female",
    roll:2,
    projects:[
        {projectname:"acd",timeline:2, role:"xyz"},
         {projectname:"acm",timeline:6, role:"pqr"},
     ],
    

  },

  {
    name:"harsh",
    age:21,
    gender:"male",
    roll:3,
    projects:[{projectname:"abc",timeline:4, role:"y"} ],
  },
];

console.log(student);
student[1].name="rishu";
student[0].projects[0].timeline=3;
student[2].roll="6";

delete student[1].roll;

const someData ={
    name:"mahi",
    age:"21",
    height:5.3,


};

const  jsontostring=JSON.stringify(someData) ;
const stringtojson=JSON.parse(jsontostring);
console.log(stringtojson);

var StdName="mansi"
var marks=99;

console.log("student with name",StdName,"scored",marks);
console .log(`student' with name ${stdName} `);