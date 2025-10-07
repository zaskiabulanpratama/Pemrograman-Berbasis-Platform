// Data siswa
const siswa = [
  { nama: "Zaskia", tugas: 80, uts: 95, uas: 85 },
  { nama: "Bulan", tugas: 75, uts: 75, uas: 90 },
  { nama: "Pratama", tugas: 70, uts: 80, uas: 90 },
  { nama: "Salman", tugas: 65, uts: 40, uas: 55 },
  { nama: "Salsa", tugas: 60, uts: 70, uas: 60 }
];

const tbody = document.querySelector("#tabelNilai tbody");

// Menampilkan data ke tabel
siswa.forEach((data, index) => {
  const na = (0.4 * data.tugas) + (0.3 * data.uts) + (0.3 * data.uas);
  const row = `
    <tr>
      <td>${index + 1}</td>
      <td>${data.nama}</td>
      <td>${data.tugas}</td>
      <td>${data.uts}</td>
      <td>${data.uas}</td>
      <td>${na.toFixed(1)}</td>
    </tr>
  `;
  tbody.innerHTML += row;
});
