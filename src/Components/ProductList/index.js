import {productlist} from "../data";
import ProductItems from "./ProductItems";
function ProductList() {
    
    return(
      
        <>
    
       <div className="product__list">
              {productlist.map((items , index) => {
                return (
                 <ProductItems
                    name =  {items.name}
                   price = {items.price}
                   image = {items.image}
                   description = {items.description}
                 />

                )
                 
})}


       </div>

    </>
          
    )
    
}
export default ProductList ;