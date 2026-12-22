 async function getNewJokes(){
    try {
        const response =await fetch(

        );
       const data =await response.json();
       console.log(response.status,response,statusText)
       document.getelementBYId("setup").innerText=data.setup;
       document.getElementById("delivery").innerText=data.delivery;



    }
    catch(e){
        console.log(e.message);
    }finally{
        console.log("ApI Calling Done");
    }
}