// 1.
const data = new Promise((resolve, reject) => {
    setTimeout(() => {
        let sukses = true

    if (sukses) {
    resolve("budi")
    } else {
    reject("Gagal ambil data!")
    }
    }, 2000);
})

data
    .then(data => console.log(data))
    .catch(err => console.log(err))
    .finally(() => console.log("Proses selesai"))

