import React, { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const FormularioDireccion = ({ onSubmit, initialData }) => {
  const [fecha, setFecha] = useState(initialData.fecha || '');
  const [banco, setBanco] = useState(initialData.banco || '');
  const [direccion, setDireccion] = useState(initialData.direccion || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Enviar los datos al componente padre
    onSubmit({
      fecha,
      banco,
      direccion
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formGroupFecha">
        <Form.Label>Fecha</Form.Label>
        <Form.Control 
          type="date" 
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          placeholder="Ingresar fecha" 
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupBanco">
        <Form.Label>Banco</Form.Label>
        <Form.Control 
          type="text" 
          value={banco}
          onChange={(e) => setBanco(e.target.value)}
          placeholder="Ingrese el banco" 
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupDire">
        <Form.Label>Dirección</Form.Label>
        <Form.Control 
          type="text" 
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
          placeholder="Ingrese La dirección" 
        />
      </Form.Group>
      <Button variant="success" type="submit">Enviar</Button>
    </Form>
  )
}

export default FormularioDireccion;