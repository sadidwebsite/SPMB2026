const scriptURL = "https://script.google.com/macros/s/AKfycbyn2JUKGCI1hIeX5CxSTHNYHverOHVzWzLnWjCMwKyon-ncwv7MzuZwEqcNzToiE77-/exec";

const form = document.getElementById("ppdbForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const btn = form.querySelector("button");

    btn.disabled = true;
    btn.innerHTML = "Mengirim Data...";

    const data = {
        nama: document.getElementById("nama").value,
        nisn: document.getElementById("nisn").value,
        tempat: document.getElementById("tempat").value,
        tanggal: document.getElementById("tanggal").value,
        jk: document.getElementById("jk").value,
        agama: document.getElementById("agama").value,
        alamat: document.getElementById("alamat").value,
        sekolah: document.getElementById("sekolah").value,
        hp: document.getElementById("hp").value,
        ayah: document.getElementById("ayah").value,
        ibu: document.getElementById("ibu").value
    };

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        }
    })

    .then(() => {

        alert("Pendaftaran berhasil!");

        form.reset();

        window.location = "success.html";

    })

    .catch((err) => {

        alert("Terjadi kesalahan.");

        console.log(err);

    })

    .finally(() => {

        btn.disabled = false;

        btn.innerHTML = "Kirim Pendaftaran";

    });

});