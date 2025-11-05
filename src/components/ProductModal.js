import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const ProductModal = ({
  show,
  handleClose,
  form,
  handleChange,
  handleSubmit,
  editId,
  viewMode, 
}) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {viewMode
            ? "Detail Produk"
            : editId
            ? "Edit Produk"
            : "Tambah Produk"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Nama Produk</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              readOnly={viewMode} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Stok</Form.Label>
            <Form.Control
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              readOnly={viewMode}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Harga</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              readOnly={viewMode}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Deskripsi</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={form.description}
              onChange={handleChange}
              readOnly={viewMode}
            />
          </Form.Group>

          {form.photo && (
            <div className="mb-3 text-center">
              <img
                src={form.photo}
                alt="Preview"
                width="150"
                style={{ borderRadius: "10px" }}
              />
            </div>
          )}

          {!viewMode && (
            <Form.Group className="mb-3">
              <Form.Label>Foto Produk</Form.Label>
              <Form.Control
                type="file"
                name="photo"
                onChange={handleChange}
              />
            </Form.Group>
          )}
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Tutup
        </Button>
        {!viewMode && (
          <Button variant="primary" onClick={handleSubmit}>
            {editId ? "Update" : "Simpan"}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default ProductModal;
