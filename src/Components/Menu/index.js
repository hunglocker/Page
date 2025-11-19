
function Menu() {


    const arrayMenu = [
    "Trang chủ",
    "Sản phẩm",
    "Tin tức",
    "Giới thiệu",
    "Liên hệ",
  ];
 // console.log không được đặt sau return 



    return(
        <>
        {arrayMenu.map((items , index) => {
           return  <li>{items}</li>
            
               
        })}
        </>
    )
}
export default Menu;