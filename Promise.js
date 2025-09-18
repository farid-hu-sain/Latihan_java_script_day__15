const ambilData = new Promise((resolve, reject) => {
    setTimeout(() => {
      let sukses = true;
  
      if (sukses) {
        resolve("Data berhasil diambil!");
      } else {
        reject("Gagal ambil data!");
      }
    }, 2000);
  });
  
  ambilData
    .then(data => console.log(data))
    .catch(err => console.log(err))
    .finally(() => console.log("Proses selesai"));

