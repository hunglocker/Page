import {country} from '../Components/data/country'
import './Country.css'


function Country() {
//     // {country.map((itemsCountry , index) => (
//     //   console.log(itemsCountry)
// ))}
    return(
        <>
          
         <div id='Country'>
               
               <ul className='list'>
               {(country || []).map((itemsCountry , index) => (
                        
                    <li className='country__item' key={itemsCountry.id}>
                                <span className='Span__name'>{itemsCountry.name}</span>
                         
                 {itemsCountry.city.filter((itemsCity , index) => {
                         if(itemsCity.population > 5) {
                            return true
                         }
                         else {
                            return false;
                         }

                       
                 })
                 .map((itemsCity , index) => (
                    
                      
                         <ul className='List__main'>

                                <li><h4 className='City__name'>{itemsCity.name}</h4></li>  
                <p className='City__popular'> <strong className='Strong__popular'>Dân số:</strong> {itemsCity.population} triệu người</p>
       

                         </ul>
                 
       

                       
                   
                 ))
                  
                 
                 
                 
                 }
              
                    
                    
                    </li>
               ))}
               </ul>

               

         </div>

        
        </>
    )
}
export default Country;