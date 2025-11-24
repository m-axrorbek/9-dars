// ==================== MASALA 1: forEach() ====================

 //MASALA 1: Foydalanuvchilar ro'yxati
 
  // TUSHUNCHA:
  // Sizda foydalanuvchilar massivi bor. Har bir foydalanuvchining
  // ism va yoshini konsolga chop etish kerak.

//  const users = [
//    { name: 'Ali', age: 25 },
//    { name: 'Laylo', age: 22 },
//    { name: 'Vali', age: 28 }
//  ];
//
// users.forEach(user => {
//  console.log(`${user.name} - ${user.age} yosh`);
//  });


// ==================== MASALA 2: forEach() ====================

 // MASALA 2: Raqamlarni 2 ga ko'paytirish
 //
 // TUSHUNCHA:
 // Raqamlar massivi bor. forEach() yordamida har bir raqamni
 // 2 ga ko'paytirilib, yangi massivga qo'shing.

// const numbers = [1, 2, 3, 4, 5];
// let doubled = [];
//
// numbers.forEach(num => {
// console.log(num * 2);
// });


// ==================== MASALA 3: map() ====================
//
// MASALA 3: Mahsulotlar narxini yangilash
//
// TUSHUNCHA:
// Do'konning mahsulotlari ro'yxati bor. map() yordamida
// barcha mahsulotlarning narxini 20% ga qimmatroq qilish kerak.

// const products = [
//     { name: 'Olma', price: 6000 },
//     { name: 'Nok', price: 9600 },
//     { name: 'Anor', price: 14400 }
//  ];
//  const newProducts = products.map(product => {
//    return {
//     name : product.name,
//     price : product.price * 1.2
//    };
//  })
//  console.log(newProducts);


// ==================== MASALA 4: map() ====================
///
// MASALA 4: Talabalarning baholari
//
// TUSHUNCHA:
// Talabalar va ularning ballari massivi bor. map() yordamida
// har bir talabaning baholari massivini bitta satrga o'zgartiring.
// const students = [
//    { name: 'Ahrorbek', grades: [85, 90, 78] },
//    { name: 'Nodira', grades: [92, 88, 95] }
//  ];
//  const result = students.map(student => ({
//    name : student.name,
//    grades : student.grades.join(", ")
//
// }));
//
// console.log(result);


// ==================== MASALA 5: filter() ====================
//
// MASALA 5: 20 yoshdan katta foydalanuvchilar
//
// TUSHUNCHA:
// Foydalanuvchilar massivi bor. filter() yordamida faqat
// 20 yoshdan katta foydalanuvchilarni tanlang.
 
//const people = [
//    { name: 'Ali', age: 18 },
//    { name: 'Bobur', age: 25 },
//    { name: 'Guli', age: 17 },
//    { name: 'Davron', age: 30 }
//  ];
//  const adults = people.filter(person => 
//    person.age > 20
//  );
//  console.log(adults);


// ==================== MASALA 6: filter() ====================
///
// MASALA 6: Sotilgan mahsulotlar
//
// TUSHUNCHA:
// Mahsulotlar massivida har bir mahsulotning "sold" (sotildi)
// xossasi bor. filter() yordamida faqat sotilgan mahsulotlarni
// ajratib oling.


//  const inventory = [
//    { name: 'Laptop', sold: true },
//    { name: 'Telefon', sold: false },
//    { name: 'Monitor', sold: true },
//    { name: 'Sichqoncha', sold: false }
//  ];
//   const soldItems = inventory.filter(item => {
//    return item.sold === true
// });
// console.log(soldItems);
 

// ==================== MASALA 7: find() ====================

// MASALA 7: Qidiruv - email orqali foydalanuvchi topish
//
// TUSHUNCHA:
// Foydalanuvchilar ro'yxati bor. find() yordamida berilgan
// emailga ega foydalanuvchini toping (birinchisini).

// const users = [
//    { id: 1, name: 'Ali', email: 'ali@mail.com' },
//    { id: 2, name: 'Bobur', email: 'bobur@mail.com' },
//    { id: 3, name: 'Guli', email: 'guli@mail.com' }
//  ];
//   const searchEmail = 'bobur@mail.com';
//   const user = users.find(u => {
//    return u.email === searchEmail
//   });
//   console.log(user);
   

// ==================== MASALA 8: find() ====================

 // MASALA 8: ID orqali mahsulot qidiruv
 //
 // TUSHUNCHA:
 // Mahsulotlar massivi bor. find() yordamida berilgan ID ga
 // ega mahsulotni toping.

// const products = [
//    { id: 101, name: 'Kitob', category: 'O\'qish' },
//    { id: 102, name: 'Daftar', category: 'Yozish' },
//    { id: 103, name: 'Qalam', category: 'Yozish' }
//  ];
//    const targetId = 102;
//     const product = products.find(p => {
//        return p.id === targetId
// });
// console.log(product);


// ==================== MASALA 9: every() ====================

// MASALA 9: Barcha talabalar imtihondan o'tdimi?
//
// TUSHUNCHA:
// Talabalar va ularning imtihon ballari massivi bor. every()
// yordamida barcha talabalar 60 dan ortiq ball olganmi yoki yo'qmi
// tekshiring (true/false).

//  const scores = [85, 72, 68, 90, 75];
//  const passingGrade = 60;

//  const allPassed = scores.every(score => {
//      if (score < 60) return false;
//     else return true;
// });
// console.log(allPassed)


// ==================== MASALA 10: every() ====================

 // MASALA 10: Barcha mahsulotlar mavjudmi?
 
 // TUSHUNCHA:
 ///Do'konning mahsulotlari bor. every() yordamida barcha
 // mahsulotlar do'konda mavjud (stock > 0) ekanligini tekshiring.
 
// const items = 
//    { name: 'Kitob', stock: 5 },
//    { name: 'Qalam', stock: 0 },
//    { name: 'Daftar', stock: 3 }];

// const inStock = items.every(item => item.stock > 0);
 
//  console.log(inStock);

 
