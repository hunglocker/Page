import { useState } from "react";
import './Lamp.css'
function Lamp() {
    // let status = false;
     
    const [color , setColor] = useState(false);
      
    const changeColor = (e) => {
       setColor(!color);
    }


    return (
        <div className= {color ? "FullColor" : ""}>
        

        <div className="fitContent">

            {/* <h1 className= {color ? "ChangeColor" : "WayColor"} >Hello xin chao cac ban</h1>
        <button className= {color ? "ChangeColor" : ""}>Change</button> */}
        <button onClick={changeColor}> {color ? "Open" : "Close"}</button> 
        <p className= {color ? "WhiteColor" : ""}>🥇 C thắng nhẹ:
C không có các tính năng như class, virtual function, exception, template... nên mã máy thường gọn hơn, chạy nhanh hơn nếu code được tối ưu thủ công tốt.

🥈 C++ gần bằng:
Nếu dùng C++ mà chỉ viết theo phong cách C (không dùng tính năng “nặng nề”), thì tốc độ gần như y hệt C.
Nhưng nếu lạm dụng OOP hoặc các thư viện trừu tượng nặng, sẽ giảm tốc nhẹ.</p>

<p className= {color ? "WhiteColor" : ""}>🥇 C++ thắng to:
Có class, template, lambda, overloading, STL, smart pointer, giúp code gọn hơn, dễ tái sử dụng, ít lỗi hơn.

🥈 C yếu hơn:
Tất cả đều làm “bằng tay” — muốn mảng động, phải malloc/free; muốn generic, phải dùng macro; muốn OOP thì phải mô phỏng thủ công.</p>


<p className= {color ? "WhiteColor" : ""}> 3. Độ kiểm soát hệ thống (Low-level control)

⚖️ Hòa:
C++ kế thừa toàn bộ khả năng của C, bạn vẫn có thể malloc, free, thao tác bit, con trỏ, địa chỉ bộ nhớ…
 C++ làm được mọi thứ C làm, nhưng C làm “mộc mạc” hơn. </p>

 <p className= {color ? "WhiteColor" : ""}>4. Khả năng mở rộng và bảo trì code

🥇 C++ thắng rõ:
Tính năng hướng đối tượng, module hóa, template, STL… giúp dự án lớn dễ quản lý hơn nhiều.

🥈 C: Dự án càng to càng rối, vì không có class hay namespace để tổ chức code.</p>

<p className= {color ? "WhiteColor" : ""} >5. Độ phức tạp và nguy cơ bug

🥇 C đơn giản hơn → ít bug từ ngôn ngữ
Không có inheritance, virtual, template... nên ít rủi ro về lỗi logic do trừu tượng.

🥈 C++ phức tạp hơn
Dễ dính các bug kiểu “object slicing”, “dangling reference”, “undefined behavior do template metaprogramming”…</p>

<hr></hr>

        </div>
        </div>
    )
    
}
export default Lamp