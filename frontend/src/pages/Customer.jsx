import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Table, Alert, Badge } from "react-bootstrap";
import api from "../services/api";
import AppNavbar from "../components/Navbar.jsx";

export default function Customer() {
  const [profile, setProfile] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: ""});
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const loadProfile = async () => {
    const { data } = await api.get("/auth/profile");
    setProfile(data);
  };

  const loadCustomers = async () => {
    const { data } = await api.get("/customers");
    setCustomers(data);
  };

  useEffect(() => {
    loadProfile();
    loadCustomers();
  }, []);

  const resetForm = () => {
    setForm({ name: "", email: "", phone: ""});
    setEditingId(null);
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/customers/${editingId}`, form);
        setMsg("Customer updated");
      } else {
        await api.post("/customers", form);
        setMsg("Customer created");
      }
      resetForm();
      loadCustomers();
      setTimeout(()=>setMsg(""), 1500);
    } catch (e) {
      alert(e.response?.data?.message || "Save failed");
    }
  };

  const editRow = (c) => {
    setEditingId(c._id);
    setForm({
      name: c.name || "",
      email: c.email || "",
      phone: c.phone || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("Delete this customer?")) return;
    try {
      await api.delete(`/customers/${id}`);
      setMsg("Customer deleted");
      loadCustomers();
      setTimeout(()=>setMsg(""), 1500);
    } catch (e) {
      alert(e.response?.data?.message || "Delete failed");
    }
  };

  return (
    <>
      <AppNavbar profile={profile} />
      <Container className="py-3">
        {msg && <Alert variant="success">{msg}</Alert>}

        {/* Form */}
        <Form onSubmit={save} className="p-3 border rounded bg-light mb-4">
          <Row>
            <Col md={3}>
              <Form.Control placeholder="Name" value={form.name}
                onChange={(e)=>setForm({...form, name:e.target.value})} required />
            </Col>
            <Col md={3}>
              <Form.Control placeholder="Email" type="email" value={form.email}
                onChange={(e)=>setForm({...form, email:e.target.value})} />
            </Col>
            <Col md={2}>
              <Form.Control placeholder="Phone" value={form.phone}
                onChange={(e)=>setForm({...form, phone:e.target.value})} />
            </Col>
            <Col md={2}>
              <Button type="submit">{editingId ? "Update" : "Create"}</Button>
              {editingId && <Button variant="secondary" className="ms-2" onClick={resetForm}>Cancel</Button>}
            </Col>
          </Row>
        </Form>

        {/* Table */}
        <Table bordered responsive hover>
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th style={{width: 140}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr><td colSpan="6" className="text-center text-muted">No customers</td></tr>
            ) : customers.map(c => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.email || <span className="text-muted">—</span>}</td>
                <td>{c.phone || <span className="text-muted">—</span>}</td>
                <td className="d-flex gap-2">
                  <Button size="sm" variant="primary" onClick={()=>editRow(c)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={()=>remove(c._id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </>
  );
}
