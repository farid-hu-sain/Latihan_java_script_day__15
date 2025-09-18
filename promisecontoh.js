const surat = fetch("https://api.myquran.com/v2/quran/surat/semua")
const asmaulhusna = fetch ("https://api.myquran.com/v2/husna/semua")
const arbain = fetch ("https://api.myquran.com/v2/hadits/arbain/semua")

// promise all (kalo satu gagal gagal semua)
Promise.all([surat, asmaulhusna, arbain])
 .then(responses => Promise.all(responses.map(r => r.json())))
 .then(data => {
    console.log("semua berhasil di ambil")
    console.dir(data, {depth: null})
 })
 .catch(e => {
    console.log("ada api yang gagal di ambil", e)
 })

// promise allsetled(nunggu semua selesai baru kasih laporan)
Promise.allSettled([surat, asmaulhusna, arbain])
 .then(result => {
  result.forEach((result, index) => {
      if(result.status === 'fulfilled') {
         console.log(API `${index + 1} sukses, result.value`)
      } else {
         console.log(API `${index + 1} gagal, result.reason`)
      }
   });
})

// promise race gunanya untuk mengambil api tercepat
Promise.race([surat, asmaulhusna, arbain])
 .then(response => response.json())
 .then(data => {
   console.log("api yang paling cepat", data)
 })
 .catch(e => {
   console.log("response gagal", e)
 })






