import axios from 'axios';
import React, { Component } from 'react'
import Jugadores from './Jugadores';

export default class Buscador extends Component {

    url = "https://apiapuestas.azurewebsites.net/"
    
    cajanombre = React.createRef();
    selectEquipo = React.createRef();

    state = {
        equipos: [],
        idequipo: 0,
        nombre: "",
        jugadores: []
    }

    loadEquipos = () => {
        let request = "api/Equipos";
        axios.get(this.url + request).then(response=>{
            this.setState({
                equipos: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadEquipos();
    }

    mostrarJugadores = () => {
        let id = this.selectEquipo.current.value;
        this.setState({
            idequipo: id
        })
    }

    mostrarJugadoresNombre = () => {
        let nombre = this.cajanombre.current.value;
        this.setState({
            nombre: nombre
        })
    }
    

  render() {
    return (
      <div style={{margin: "auto", width:"50%"}}>
        <label>Nombre jugador:</label><br></br>
        <input type='text' ref={this.cajanombre}></input><br></br>
        <button onClick={this.mostrarJugadoresNombre}>Buscar jugadores nombre</button><br></br>
        <label>Seleccione equipo</label><br></br>
        <select ref={this.selectEquipo}>
            {
                this.state.equipos.map((equipo, index)=>{
                    return(
                        <option key={index} value={equipo.idEquipo}>{equipo.nombre}</option>
                    )
                })
            }
        </select><br></br>
        <button onClick={this.mostrarJugadores}>Buscar jugadores equipo</button>
        {
            this.state.idequipo != 0 &&
            <Jugadores idequipo={this.state.idequipo} nombre={this.state.nombre}/>
        }
        {
            this.state.nombre != "" &&
            <Jugadores nombre={this.state.nombre}/>
        }        
      </div>
    )
  }
}
