import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import {styled} from 'styled-components'

const EstiloForm = styled.div`
  max-height: 20rem;
  padding: 1rem;
  overflow-y: auto;
`

const FormularioCajeros = ({ onSubmit }) => {

  const [cantidad, setCantidad] = useState(0);
  const [detalle, setDetalle] = useState('');
  const [series, setSeries] = useState([]);

  const handleCantidadChange = (e) => {
    const valor = parseInt(e.target.value) || 0;
    setCantidad(valor);

    // Ajustar la cantidad de campos según el valor ingresado
    const nuevosSeries = Array.from({ length: valor }, (_, i) => series[i] || '');
    setSeries(nuevosSeries);
  };

  const handleSerieChange = (index, valor) => {
    const nuevasSeries = [...series];
    nuevasSeries[index] = valor;
    setSeries(nuevasSeries);
  };

    const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ cantidad, detalle, series });
    }
  return (
    <EstiloForm>
        <Form onSubmit={handleSubmit}>
          <h2>Cajeros</h2>
      <Form.Group className="mb-3" controlId="formGroupCantidad">
        <Form.Label>Cantidad</Form.Label>
        <Form.Control type="number" placeholder="Ingresar Cantidad" value={cantidad}
          onChange={handleCantidadChange} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupDetalle">
        <Form.Label>Detalle</Form.Label>
        <Form.Control type="text" placeholder="Ingrese el Detalle" value={detalle} onChange={(e) => setDetalle(e.target.value)} />
      </Form.Group>
       {series.map((serie, index) => (
        <Form.Group className="mb-3" controlId={`formGroupSerie${index}`} key={index}>
          <Form.Label>Número de Serie #{index + 1}</Form.Label>
          <Form.Control
            type="text"
            placeholder={`Ingrese el nro de serie ${index + 1}`}
            value={serie}
            onChange={(e) => handleSerieChange(index, e.target.value)}
          />
        </Form.Group>
        ))}
            <Button variant="success" type="submit">Enviar</Button>
    </Form>


    </EstiloForm>
  )
}

export default FormularioCajeros