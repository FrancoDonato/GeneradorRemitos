import React from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';


const FormularioOtros = ({ onSubmit, initialData }) => {
  const [cantidadProd, setCantidadProd] = useState(initialData.cantidadProd || '');
  const [producto, setProducto] = useState(initialData.producto || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Enviar los datos al componente padre
    onSubmit({
      cantidadProd,
      producto
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
        <h2>Otros ingresos</h2>
      <Form.Group className="mb-3" controlId="formGroupCantidad">
        <Form.Label>cantidad</Form.Label>
        <Form.Control 
          type="number" 
          value={cantidadProd}
          onChange={(e) => setCantidadProd(e.target.value)}
          placeholder="Ingresar cantidad" 
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupBanco">
        <Form.Label>Producto</Form.Label>
        <Form.Control 
          type="text" 
          value={producto}
          onChange={(e) => setProducto(e.target.value)}
          placeholder="Ingrese el Producto" 
        />
      </Form.Group>
      <Button variant="success" type="submit">Enviar</Button>
    </Form>
  )
}

export default FormularioOtros