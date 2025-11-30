import { useEffect, useState } from "react";
import { api } from "./api";

function App() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [form, setForm] = useState({
    nama: "",
    nim: "",
    jurusan: "",
  });
  const [loading, setLoading] = useState(false);

  const fetchMahasiswa = async () => {
    try {
      setLoading(true);
      const res = await api.get("/mahasiswa");
      setMahasiswa(res.data);
    } catch (err) {
      console.error(err);
      alert("Gagal ambil data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMahasiswa();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.post("/mahasiswa", form);
    setForm({ nama: "", nim: "", jurusan: "" });
    fetchMahasiswa();
  } catch (err) {
    console.error("ERROR SIMPAN:", err.response?.status, err.response?.data);
    alert(
      "Gagal simpan data: " +
        (err.response?.data?.message || JSON.stringify(err.response?.data) || err.message)
    );
  }
};


  const handleDelete = async (id) => {
    if (!confirm("Yakin hapus?")) return;
    try {
      await api.delete(`/mahasiswa/${id}`);
      fetchMahasiswa();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus data");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "20px auto", fontFamily: "sans-serif" }}>
      <h1>Data Mahasiswa (React + Laravel 12 API)</h1>

      <h2>Tambah Mahasiswa</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div>
          <label>Nama</label><br />
          <input
            name="nama"
            value={form.nama}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>NIM</label><br />
          <input
            name="nim"
            value={form.nim}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Jurusan</label><br />
          <input
            name="jurusan"
            value={form.jurusan}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Simpan</button>
      </form>

      <h2>List Mahasiswa</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>NIM</th>
              <th>Jurusan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.nama}</td>
                <td>{m.nim}</td>
                <td>{m.jurusan}</td>
                <td>
                  {/* Edit bisa ditambah nanti */}
                  <button onClick={() => handleDelete(m.id)}>Hapus</button>
                </td>
              </tr>
            ))}
            {mahasiswa.length === 0 && (
              <tr>
                <td colSpan="5">Belum ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
