import React, { useEffect, useState } from "react";
import { Table, Button, Container } from "react-bootstrap";
import api from "../api/api";
import ProductModal from "../components/ProductModal";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    stock: "",
    price: "",
    description: "",
    photo: null,
  });
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [viewMode, setViewMode] = useState(false); // 👈 tambahan

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "photo") {
      setForm({ ...form, photo: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("stock", form.stock);
    formData.append("price", form.price);
    formData.append("description", form.description);
    if (form.photo) formData.append("photo", form.photo);

    const token = localStorage.getItem("token");

    try {
      if (editId) {
        await api.put(`/products/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await api.post("/products", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      setShow(false);
      setForm({
        name: "",
        stock: "",
        price: "",
        description: "",
        photo: null,
      });
      setEditId(null);
      setViewMode(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Terjadi kesalahan");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus produk ini?")) {
      const token = localStorage.getItem("token");
      try {
        await api.delete(`/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchProducts();
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Terjadi kesalahan");
      }
    }
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Daftar Produk</h3>
      <Button
        variant="primary"
        onClick={() => {
          setShow(true);
          setEditId(null);
          setViewMode(false);
          setForm({
            name: "",
            stock: "",
            price: "",
            description: "",
            photo: null,
          });
        }}
      >
        Tambah Produk
      </Button>

      <Table striped bordered hover className="mt-3 align-middle">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Stok</th>
            <th>Harga</th>
            <th>Deskripsi</th>
            <th>Foto</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.stock}</td>
                <td>Rp {item.price.toLocaleString()}</td>
                <td>{item.description}</td>
                <td>
                  {item.photo && (
                    <img
                      src={item.photo}
                      alt={item.name}
                      width="80"
                      style={{ borderRadius: "8px" }}
                    />
                  )}
                </td>
                <td>
                  <Button
                    size="sm"
                    variant="info"
                    onClick={() => {
                      setViewMode(true); // 👈 mode lihat
                      setEditId(item.id);
                      setForm({
                        name: item.name,
                        stock: item.stock,
                        price: item.price,
                        description: item.description,
                        photo: item.photo,
                      });
                      setShow(true);
                    }}
                  >
                    Lihat
                  </Button>{" "}
                  <Button
                    size="sm"
                    variant="warning"
                    onClick={() => {
                      setViewMode(false);
                      setEditId(item.id);
                      setForm({
                        name: item.name,
                        stock: item.stock,
                        price: item.price,
                        description: item.description,
                        photo: null,
                      });
                      setShow(true);
                    }}
                  >
                    Edit
                  </Button>{" "}
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                Tidak ada produk
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <ProductModal
        show={show}
        handleClose={() => setShow(false)}
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editId={editId}
        viewMode={viewMode} 
      />
    </Container>
  );
}

export default Dashboard;
