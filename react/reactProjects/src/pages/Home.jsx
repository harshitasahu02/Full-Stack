import Product from "../components/Product";
const Home=()=>{
    function selectedProduct(productName){
        console.log(productName);
    }

    return (
        <>
           <div>Home</div>
           <div className="">roadies </div>
           <Product selectProduct ={selectProduct} pdName="filp flops"/>
           <Product selectProduct ={selectProduct} pdName="slippers"/>
            <Product selectProduct ={selectProduct} pdName="athleo"/>
           <Product selectProduct ={selectProduct} pdName="athleo blue"/>
        </>
    );
};

export default Home;