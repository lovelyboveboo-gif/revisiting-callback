/* 
1. Callback & Higher-Order Function มีข้อดีอย่างไร
Answer:
- ใช้โค้ดซ้ำได้ เช่น calculate ตัวเดียวใช้ได้ทั้งบวก ลบ คูณ หาร
- เพิ่มความสามารถใหม่ได้ง่าย แค่เขียน function ใหม่แล้วส่งเข้าไป ไม่ต้องแก้ function หลัก
- แยกหน้าที่ชัดเจน แต่ละ function ทำงานอย่างเดียว เช่น การเช็กหารด้วย 0 อยู่ใน divide ที่เดียว จึงแก้ไขและทดสอบง่าย


2. จากการลองใช้ Callback Function ในระบบเกมและระบบแจ้งเตือน คุณคิดว่าโค้ดอ่านง่ายขึ้นหรือไม่ เพราะอะไร 
Answer:
คิดว่าอ่านง่ายขึ้น เพราะชื่อ function บอกสิ่งที่จะเกิดขึ้นได้เลย เช่น playerAction(attack) หรือ sendNotification(postLiked)
และไม่ต้องไล่อ่าน if/else ยาว ๆ ใน function เดียว
แต่ถ้าซ้อน callback กันหลายชั้นก็อาจอ่านยากขึ้นได้ จึงควรตั้งชื่อให้ชัดเจนและไม่ซ้อนลึกเกินไป


3. หากต้องสอนเพื่อนให้เข้าใจ Callback & Higher-Order Function ใน 5 นาที จะอธิบายอย่างไร 
Answer:
เปรียบเทียบกับเครื่องเล่นเกม: ตัวเครื่องคือ Higher-Order Function ส่วนตลับเกมคือ Callback Function
เครื่องเดิมใส่ตลับไหนก็เล่นเกมนั้น โดยไม่ต้องดัดแปลงตัวเครื่อง

- Callback Function คือ function ที่ถูกส่งเข้าไปเป็น parameter ของ function อื่น
- Higher-Order Function คือ function ที่รับ function เป็น parameter หรือ return function ออกมา

ตัวอย่าง:
    function attack() { return "โจมตี!"; }
    function playerAction(action) { return action(); }
    playerAction(attack); // "โจมตี!"

ข้อควรจำ: ส่ง attack (ตัว function) ไม่ใช่ attack() (ผลลัพธ์ของ function)


*/

