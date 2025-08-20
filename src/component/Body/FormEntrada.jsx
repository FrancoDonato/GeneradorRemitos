import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import {styled} from 'styled-components'
import Button from 'react-bootstrap/Button';
import { SlArrowRight } from "react-icons/sl";
import { SlArrowLeft } from "react-icons/sl";
import FormularioDireccion from '../Formularios/FormularioDireccion';
import FormularioCajeros from '../Formularios/FormularioCajeros';
import DatosIngresados from '../Formularios/DatosIngresados';
import { useState } from 'react';
import FormularioOtros from '../Formularios/FormularioOtros';

const Contenedor = styled.div`
width: 100%;
height: 80vh;
margin-top:3rem;
display: flex;
justify-content: space-around;
align-items: center;
`

const Botonera = styled.div`
width: 100%;
margin-top: 1rem;
display: flex;
justify-content: space-between;
`


function FormEntrada() {

const [mostrarFormulario, setMostrarFormulario] = useState(0);
 const [datosFormulario, setDatosFormulario] = useState({
    fecha: '',
    banco: '',
    direccion: '',
    cantidad: 0,
    detalle: '',
    series: [],
    cantidadProd: 0,
    producto:'',
  });

  const handleDireccionSubmit = (datos) => {
    setDatosFormulario(prev => ({
      ...prev,
      ...datos
    }));
  };

  const handleCajerosSubmit = (datos) => {
    setDatosFormulario(prev => ({
      ...prev,
      ...datos
    }));
  };

  const handleOtrosSubmit = (datos) => {
    setDatosFormulario(prev => ({
      ...prev,
      ...datos
    }));
  };

  return (

    <Contenedor>
    <Card style={{ width: '35rem', height:'30rem', display:'flex', justifyContent:'center', alignItems:'center', padding:'1rem', margin:'2rem', backgroundColor:'#E1E5EA'}}>
     <Card.Body>

        {mostrarFormulario === 0 ? (
        <FormularioDireccion 
        onSubmit={handleDireccionSubmit}
        initialData={datosFormulario}
        />
        ) : mostrarFormulario === 1 ? (
            <FormularioCajeros 
            onSubmit={handleCajerosSubmit}
            initialData={datosFormulario}
            />
        ) : mostrarFormulario === 2 ?(
          <FormularioOtros 
          onSubmit={handleOtrosSubmit}
          initialData={datosFormulario}
          />
        ) : null}

      <Botonera>

         {mostrarFormulario > 0 && (
      <Button variant="secondary" onClick={() => setMostrarFormulario(mostrarFormulario - 1)}><SlArrowLeft /></Button>)}
      {mostrarFormulario <2 && (
      <Button variant="secondary"onClick={() => setMostrarFormulario(mostrarFormulario + 1)}><SlArrowRight /></Button>)}

      </Botonera>

      </Card.Body>
    </Card>

    
     <DatosIngresados
      datos={datosFormulario || { cantidad: 0, detalle: '', series: [] }}
     />

    </Contenedor>
  );
}

export default FormEntrada;