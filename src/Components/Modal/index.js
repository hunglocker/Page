import { useState } from "react";
function Modal() {
          const[isModal , setModal] = useState(false)

          const handleClick = (e) => {
                setModal(!isModal)
          }
    return(
        <>

          <button onClick={handleClick}>Click</button>
          {isModal && (
                   
                   <div className="content">
             <p>initialState: The value you want the state to be initially. It can be a value of any type, but there is a special behavior for functions. This argument is ignored after the initial render.</p>
          </div>

          )}
          

        
        </>
    )
}
export default Modal;