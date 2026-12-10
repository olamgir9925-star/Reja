// Tasklr uchun train.js fayli

//MITTASK
// TASK D : 

//Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
function checkContent(str1, str2) {
     

    if (str1.length !== str2.length ) {
        
    }
   
    if (str1 === str2) {
        return true;
    } else {
        return false;
    }
}

console.log(checkContent("group", "group")); // true
console.log(checkContent("hello", "world")); // false


// MITASK-C

// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
// const moment = require("moment");

// class Shop {
//     constructor(non, lagmon, cola) {
//         this.non = non;
//         this.lagmon = lagmon;
//         this.cola = cola;
//     }

//     qoldiq() {
//         const time = moment().format("HH:mm");
//         console.log(`hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`);
//     }

//     sotish(product, amount) {
//         if (!["non", "lagmon", "cola"].includes(product) || !Number.isInteger(amount) || amount <= 0) {
//             console.log("Mahsulot nomini va to'g'ri miqdorni kiriting");
//             return;
//         }
//         if (this[product] < amount) {
//             console.log(`Yetarli miqdorda ${product} mavjud emas`);
//             return;
//         }

//         this[product] -= amount;
//         const time = moment().format("HH:mm");
//         console.log(`hozir ${time}da ${amount}ta ${product} sotildi`);
//         this.qoldiq();
//     }

//     qabul(product, amount) {
//         if (!["non", "lagmon", "cola"].includes(product) || !Number.isInteger(amount) || amount <= 0) {
//             console.log("Mahsulot nomini va to'g'ri miqdorni kiriting");
//             return;
//         }

//         this[product] += amount;
//         const time = moment().format("HH:mm");
//         console.log(`hozir ${time}da ${amount}ta ${product} qabul qilindi`);
//         this.qoldiq();
//     }
// }

// const shop = new Shop(5, 4, 9);
// shop.qabul("cola", 4);
// shop.sotish("cola",1);
// shop.qoldiq();



// MITASK-B

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

//Define
// function rafael(raqam) {
//     let count = 0;

//     for (let i = 0; i < raqam.length; i++) {
//       if (raqam[i] >= 0 && raqam[i] <= 9) {
//         ++count 
//       }
//     }

//     return count;
// }

// //Call 
// console.log(rafael("ad2a54y7944wetsfgb")); // 7










// function countLetters(str) {
//     let count = 0;

//     for (let i = 0; i < str.length; i++) {
//         if (
//             (str[i] >= "a" && str[i] <= "z") ||
//             (str[i] >= "A" && str[i] <= "Z")
//         ) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countLetters("ad2a54y79weot0sfgb9")); // 10

// A_TASK
// TASK A

// Harf sifatida kiritilgan birinchi parametr, 
// kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
// Funktsiya tuzing

// Masalan: countLetter("e", "engineer")
// 'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
// 3 sonini qaytaradi
//define
// function countLetter(lettter, word) {
//     let count = 0;
//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === lettter) {
//             count++;
//         }
//     }
//     return count === 0? "Bu harf so'zda yo'q" : count;
    
// }
// // call
// console.log(countLetter("e", "engineer")); 
// console.log(countLetter("z", "engineer")); // Bu harf so'zda yo'q
// console.log(countLetter("n", "engineer")); 


// Asynchronous functionnpm 
// Asynchronous function bu boshqa functionni kutmasdan ishlaydigan functiondir. Asynchronous functionlar asinxron kodni boshqarish uchun ishlatiladi.

// console.log("Jack Ma maslahatlari");
// const list = [
//     "Yaxshi talaba buling", // 0-20 
//     "tugri boshliq tanlang va kuproq xato qiling", // 20 - 30
//     "uzingiz uchun ishlashni boshlang", // 30 - 40
//     'siz kuchli bulgan narsani qiling', // 40 - 50
//     'yoshlarga invistetsiya qiling', // 50 - 60
//     "endi dam olish vaqti keldi", // 60 - 70
// ]


// async function maslahatbering(a,) {
//    if (typeof a !== "number") throw new Error("insert a number");
//    else if (a <= 20) return list[0];
//    else if (a > 20 && a <= 30) return list[1];
//    else if (a > 30 && a <= 40) return list[2];
//    else if (a > 40 && a <= 50) return list[3];
//    else if (a > 50 && a <= 60) return list[4];
//      else {
//         return new Promise((resolve, reject) => { // Promise bu asinxron kodni boshqarish uchun ishlatiladigan objectdir. Promise 3 ta holatga ega: pending, fulfilled, rejected. Pending holatida promise hali bajarilmagan. Fulfilled holatida promise bajarilgan va natija qaytarilgan. Rejected holatida promise bajarilmagan va xato qaytarilgan.
//             setTimeout(() => {
//                 resolve(list[5]);
//             }, 5000);
            
            
//         });
//     }
// }

// then va catch bilan ishlatish

// console.log("passed here 0");
// maslahatbering(33)
// .then((data) => {
//     console.log("javob:", data);
// })
// .catch((err) => {
//     console.log("ERROR:", err);
// }) ;
// console.log("passed here 1");


// async va await bilan ishlatish
// async function run() {
//     let javob = await maslahatbering(33);
//     console.log(javob);   
//     let javob1 = await maslahatbering(44);
//     console.log(javob1);
//     let javob2 = await maslahatbering(55);
//     console.log(javob2);
//     let javob3 = await maslahatbering(66);
//     console.log(javob3);
// }
// run();



// CALLBACK FUNCTION
 // 1. Callback function nima?
 // Javob: Callback function bu boshqa functionga argument sifatida beriladigan functiondir. Callback functionlar asinxron kodni boshqarish uchun ishlatiladi.

 // 2. Callback functionni qanday ishlatish mumkin?

// Javob: Callback functionni ishlatish uchun, birinchi function ichida ikkinchi functionni chaqirish kerak.
// console.log("Jack Ma maslahatlari");
// const list = [
//     "Yaxshi talaba buling", // 0-20 
//     "tugri boshliq tanlang va kuproq xato qiling", // 20 - 30
//     "uzingiz uchun ishlashni boshlang", // 30 - 40
//     'siz kuchli bulgan narsani qiling', // 40 - 50
//     'yoshlarga invistetsiya qiling', // 50 - 60
//     "endi dam olish vaqti keldi", // 60 - 70
// ]


// function maslahatbering(a, callback) {
//    if (typeof a !== "number") callback("insert a number", null);
//    else if (a <= 20) callback(null, list[0]);
//    else if (a > 20 && a <= 30) callback(null, list[1]);
//    else if (a > 30 && a <= 40) callback(null, list[2]);
//    else if (a > 40 && a <= 50) callback(null, list[3]);
//    else if (a > 50 && a <= 60) callback(null, list[4]);
//      else {
//         setTimeout(function () {
//             callback(null, list[5]);
//         }, 5000);
//     }
// }

// console.log("passed here 0");
// maslahatbering(33, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("javob:", data);
//     }
// })