import Product from "../components/Product";
const Home=()=>{
    function selectedProduct(productName){
        console.log(productName);
    }

    return (
        <>
           <div>Home</div>
           <Product selectProduct ={selectProduct} pdName="Laptop"/>
           <Product selectProduct ={selectProduct} pdName="Mobile"/>
        </>
    );
};

export default Home;