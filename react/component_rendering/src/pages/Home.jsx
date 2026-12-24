import Product from "../components/Product";
const Home=()=>{
    function selectedProduct(productName){
        console.log(productName);
    }

    return (
        <>
           <div>Home</div>
           <div className="flex justify-between">
            <Product selectProduct ={selectedProduct} pdName="Laptop"/>
           <Product selectProduct ={selectedProduct} pdName="Mobile"/>
           </div>
        </>
    );
};

export default Home;