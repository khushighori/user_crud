import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Form, Row, Col, Button, Table, Card, Alert } from 'react-bootstrap';

const Usercomponents = () => {

    const [form, setForm] = useState({
        name: '',
        age: '',
        salary: '',
        contact: '',
        email: ''
    });

    const [data, setData] = useState([]);
    const [editId, setEditId] = useState(null);
    const [errors, setErrors] = useState({});

    // Handle input
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Validation
    const validate = () => {
        let err = {};

        if (!form.name) err.name = "Name is required";
        if (!form.age || form.age <= 0) err.age = "Valid age required";
        if (!form.salary) err.salary = "Salary is required";
        if (!form.contact || form.contact.length !== 10)
            err.contact = "Contact must be 10 digits";
        if (!form.email)
            err.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email))
            err.email = "Invalid email format";

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    // Save Data
    const saveData = (e) => {
        e.preventDefault();
        if (!validate()) return;

        if (editId !== null) {
            const updated = data.map((item, index) =>
                index === editId ? form : item
            );
            setData(updated);
            setEditId(null);
        } else {
            setData([...data, form]);
        }

        setForm({
            name: '',
            age: '',
            salary: '',
            contact: '',
            email: ''
        });
        setErrors({});
    };

    const deleteData = (id) => {
        setData(data.filter((_, index) => index !== id));
    };

    const editData = (id) => {
        setForm(data[id]);
        setEditId(id);
    };

    return (
        <Container className="mt-4">
            <Card className="shadow-lg p-3 mb-4 bg-white rounded">
                <Card.Body>
                    <Card.Title className="text-center text-primary">
                        User Registration Form
                    </Card.Title>

                    <Form onSubmit={saveData}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <Alert variant="danger">{errors.name}</Alert>}
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Age</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="age"
                                        value={form.age}
                                        onChange={handleChange}
                                    />
                                    {errors.age && <Alert variant="danger">{errors.age}</Alert>}
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Salary</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="salary"
                                        value={form.salary}
                                        onChange={handleChange}
                                    />
                                    {errors.salary && <Alert variant="danger">{errors.salary}</Alert>}
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Contact Number</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="contact"
                                        value={form.contact}
                                        onChange={handleChange}
                                    />
                                    {errors.contact && <Alert variant="danger">{errors.contact}</Alert>}
                                </Form.Group>
                            </Col>

                            <Col md={12}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <Alert variant="danger">{errors.email}</Alert>}
                                </Form.Group>
                            </Col>
                        </Row>

                        <div className="text-center">
                            <Button variant="success" type="submit" className="me-2">
                                {editId !== null ? "Update" : "Submit"}
                            </Button>
                            <Button variant="secondary" onClick={() => setForm({
                                name: '', age: '', salary: '', contact: '', email: ''
                            })}>
                                Reset
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>

            <Table striped bordered hover responsive>
                <thead className="table-dark">
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Salary</th>
                        <th>Contact</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                            <td>{item.salary}</td>
                            <td>{item.contact}</td>
                            <td>{item.email}</td>
                            <td>
                                <Button variant="warning" size="sm" onClick={() => editData(index)}>
                                    Edit
                                </Button>{' '}
                                <Button variant="danger" size="sm" onClick={() => deleteData(index)}>
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default Usercomponents;
