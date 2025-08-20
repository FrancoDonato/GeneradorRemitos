import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import {styled} from 'styled-components'

const EstiloDatos = styled.div`
 max-height: 25rem;
  padding: 1rem;
  width: 25rem;
  overflow-y: auto;
`
const DatosIngresados = ({ datos }) =>
    { const { fecha, banco, direccion, cantidad, detalle, series } = datos; 

      const seriesArray = Array.isArray(series) ? series : [];


    return (
      <Card style={{  
        width: '35rem', height:'30rem', display:'flex', justifyContent:'center', alignItems:'center', padding:'1rem', margin:'2rem', backgroundColor:'#E1E5EA'
           }}>
            <Card.Header>Datos ingresados</Card.Header>
        <EstiloDatos> 
            <Card.Body>
                
             <Card.Text><strong>Fecha:</strong> {fecha}</Card.Text>
             <Card.Text><strong>Banco:</strong> {banco}</Card.Text>
             <Card.Text><strong>Direccion:</strong> {direccion}</Card.Text>
             <Card.Text><strong>Cantidad:</strong> {cantidad}</Card.Text>
             <Card.Text><strong>Detalle:</strong> {detalle}</Card.Text>
             <Card.Text><strong>Números de Serie:</strong></Card.Text>
             {series.length > 0 ? (
               <ul>
                 {series.map((serie, index) => (
                   <li key={index}>{serie}</li>
                  ))}
               </ul>
             ) : (
               <Card.Text>No hay series ingresadas.</Card.Text>
              )}
                <Button variant="primary">Crear Archivo</Button>
            </Card.Body>
              </EstiloDatos>
        </Card>
    );
};

export default DatosIngresados;