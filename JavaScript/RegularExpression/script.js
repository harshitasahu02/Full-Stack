const Form1=document.getElementById("form1")
Form1.addEventListener("submit",  ()=> {
    const formdata = new FormData(Form1);

    const nm=formdata.get("fullname");

    
//     let  isvalid=true;

//     for(var i=0;i<nm.length; i++) {
//         if( 
//             (nm.charAt(i)>="A"&& nm.charAt(i)<="Z")||
//              (nm.charAt(i)>="a"&& nm.charAt(i)<="z")||
//              nm.charAt(i)===" "

//         ){
//             let isvalid=true;

//         }else{
//            isvalid=false;
//                 break;
//  } }

//  console.log(isvalid ? "valid" :"Invalid");

console.log(/^[A-Za-z ]+$/.test(nm) ? "Valid" : "Invalid")

  //   console.log(isValid ? "Valid" : "Invalid");
  });
    