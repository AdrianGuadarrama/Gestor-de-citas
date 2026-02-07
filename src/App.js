import { useState } from 'react'; //Usamos la herramienta useState que nos sirve para guardar informacion de manera temporal, texto o valore 
import './App.css'; //Hacemos el vinculo con la clase app.css que es de donde jalara los estilos

function App() { //Basicamente seria el inicio de la pantalla principal de lo que estemos diseñando

  //const nos indica que vamos a declarar algo que aun no asignamos y puede cambiar su valor pero su nombre o referencia es la misma
  //mensaje es una varibale que guarda un texto no asignado aun 
  //setmensaje es la funcion para cambiar el texto 
  //useState le estamos asignando el valor "" osea vacio, esto permite que cuando cambie el contenido de la variable 
  //mensaje con la funcion setMensaje, useState esta va actualizar la pantalla para visualizar el cambio
  const [mensaje, setMensaje] = useState(""); 
  
  //Aqui estamos creando una funcion llamada guardarcita que al ejecutarse cambie el valor de la variable mensaje con  
  //la funcion setMensaje y dandole un nuevo contenido que seria el texto "✅ Cita registrada correctamente" entonces 
  //useState al detectar este cambio hara que la pantalla o pagina se actualice para ver el cambio 
  const guardarCita = () => {
    setMensaje("✅ Cita registrada correctamente");
  };

  return ( //Aqui empezamos con lo que se viasualizara en la pantalla osea que todo lo que este en el return es interfaz
   
    <div className="container">  {/*Es un contenedor como es en html que nos ayudara a darle un orden al formulario*/}
      <h1>Control de Citas</h1> {/* Titulos normales de HTML */}
      <h2>Registrar nueva cita</h2>{/* Titulos normales de HTML */}

      <label>Ingresa tu nombre</label>{/*Texto + caja para escribir*/}
      <input type="text" />

      <label>Fecha</label>{/*Texto + caja pde tipo fecha*/}
      <input type="date" />

      <label>Hora</label>{/*Texto + caja de tipo hora*/}
      <input type="time" />

      <label>Motivo de la cita</label> {/*Texto + caja para escribir*/}
      <input type="text" />

      {/*onClick significa que cuando se presione se va activar la funcion creada al inicio de guardarCita esto hara que 
      al presionar el boton el valor de la variable mensaje cambie y se asigne su nuevo contenido o texto y se actualice
      la pagina haciendo que se visualice */}
      <button onClick={guardarCita}>Guardar cita</button> 

      <p className="mensaje">{mensaje}</p>{/*Aqui hacemos que el texto se visualice como parrafo*/}
    </div>
  );
}

export default App; //Esto le indica a react que muestre todo lo que diseñados a react ya que si no esta no muestra nada

