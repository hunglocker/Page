import { TfiAlignJustify } from "react-icons/tfi";
import { TfiBookmark } from "react-icons/tfi";
function Login() {
    
   const isLogin = true;
   return(
    <>
     {isLogin === true? 
     (<>
       
     </>) 
     : (<>
      <div>
        Đăng ký và đăng nhập
      </div>
     </>)}



       {isLogin === true? 
     (<>
       <TfiBookmark />
     </>) 
     : (<>
      <div>

      </div>
     </>)}






    </>
   )


    
   
}
export default Login