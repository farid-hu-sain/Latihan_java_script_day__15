// // 1.
// function promiseSederhana() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve ("Operasi berhasil")
//         }, 2000);
//     })
// }

// promiseSederhana()
//     .then((hasil) => {
//         console.log(hasil);
//     });


// // 2.
// const data = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let sukses = true

//     if (sukses === true) {
//     resolve("Data berhasil diproses")
//     } else {
//     reject("Operasi gagal")
//     }
//     }, 2000);
// })

// data
//     .then(data => console.log(data))
//     .catch(err => console.log(err))


// // 3. 
// const promisePertama = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve(5);
//     }, 2000);
// });

// promisePertama
//     .then(x => {
//         console.log(x);
//         return x * 2;
//     })
//     .then(x => {
//         console.log(x);
//         return x + 10;
//     })
//     .then(x => {
//         console.log(x);
//     })
//     .catch(e => console.log("error", e))
//     .finally(() => console.log("proses selesai"))


// // 4.
// fetch("https://equran.id/api/v2/surat/114")
//  .then((response => response.json()))
//  .then((data) => {
//     console.log(data); 
//  })


// // 5.
// fetch("https://equran.id/api/v2/surat/114")
//  .then(response => {
//     if(!response.ok) {
//         console.error("gagal ambil data quran")
//     }
//     return response.json()
//  })
//  .then(data => {
//     console.log("quran berhasil di ambil")
//     console.log(data)
//  })
//  .catch(e => console.error("error", e.message))
//  .finally(() => console.log("proses selesai"))


// 6.
// fetch("https://equran.id/api/v2/surat/114")
//  .then((response => response.json()))
//  .then((data) => {
//     console.log(data); 
//  })
// .catch((Error) => {
//     console.log(Error);
// }) 
// .finally(() => console.log("proses selesai, apapun hasilnya"))


// //7.
// const arbain = fetch("https://api.myquran.com/v2/hadits/arbain/semua")
// const asmaulhusna = fetch ("https://api.myquran.com/v2/husna/semua")
// Promise.race([arbain, asmaulhusna])
//  .then(response => response.json())
//  .then(data => {
//    console.log("api yang paling cepat", data)
//  })
//  .catch(e => {
//    console.log("response gagal", e)
//  })


// //8.
// const quran = fetch("https://api.myquran.com/v2/quran/surat/semua")
// const asmaulhusna = fetch ("https://api.myquran.com/v2/husna/semua")
// const salah = fetch("https://api.myquran.com/v2/husna/salah")
// Promise.allSettled([quran, asmaulhusna, salah])
// .then(result => {
//     result.foreach((result, index) => {
//         if(result.status === 'fulfilled') {
//             console.log(API `${index + 1} sukses, result.value`)
//         } else {
//             console.log(API `${index + 1} gagal, result.reason`)
//         }
//   })
// })

// // 9. 
//  const arbain = fetch("https://api.myquran.com/v2/hadits/arbain/semua")
// const quran = fetch("https://api.myquran.com/v2/quran/surat/semua")
// const asmaulhusna = fetch ("https://api.myquran.com/v2/husna/semua")
// Promise.all([quran, asmaulhusna, arbain])
// .then(Responses => Promise.all(Responses.map(r => r.json())))
// .then(data => {
//     console.log("semua berhasil di ambil")
//     console.dir(data, {depth: null})
// })
// .catch(e => {
//     console.log("ada api yang gagal di ambil", e)
// })

// 10.
function timeout(ms) {
    return new Promise((_, reject) => {
        setTimeout(() => {
           reject("timeout API terlalu lama") 
        }, ms);
    })
}

Promise.race([
    fetch ("https://equran.id/api/v2/surat/1").then((res) => res.json()),timeout (5000)
])
.then((data) => {
    console.log("data berhasil diambil" + data);
})
.catch((error) => {
    console.log(error);
})

