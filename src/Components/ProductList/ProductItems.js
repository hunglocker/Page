function ProductItems(props) {
        console.log(props)
    return(
        
        <>


          <div className="listProduct" key={props.id}>
                    <h1> Name : {props.name}</h1>
                    <img src= {props.image} alt= {props.name}></img>
                     <p>price: {props.price}</p>
                     <p>description : {props.description}</p>

                </div>




         
        </>
    )
}
export default ProductItems