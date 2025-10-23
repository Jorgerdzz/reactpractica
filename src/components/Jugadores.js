import axios from 'axios';
import React, { Component } from 'react'

export default class Jugadores extends Component {

    url = "https://apiapuestas.azurewebsites.net/";

    state = {
        jugadores: [],
    }

    loadJugadores = () => {
        let request = "api/Jugadores/JugadoresEquipos/" + this.props.idequipo;
        axios.get(this.url + request).then(response=>{
            this.setState({
                jugadores: response.data
            })
        })
    }

    loadJugadoresNombre = () => {
        let nombre = this.props.nombre;
        let request = "api/Jugadores/BuscarJugadores/" + nombre;
        axios.get(this.url + request).then(response=>{
            this.setState({
                jugadores: response.data
            })
        })
    }


    componentDidMount = () => {
        this.loadJugadores();
    }

    componentDidUpdate = (oldProps) =>{
        if(oldProps.idequipo != this.props.idequipo){
            this.loadJugadores();
        }
        if(oldProps.nombre != this.props.nombre){
            this.loadJugadoresNombre();
        }
    }

    

  render() {
    return (
        <table>
            <thead>
                <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Posición</th>
                    <th>Pais</th>
                </tr>
            </thead>
            <tbody>
                {
                    this.state.jugadores.map((jugador, index)=>{
                        return(
                            <tr>
                                <td><img src={jugador.imagen}></img></td>
                                <td>{jugador.nombre}</td>
                                <td>{jugador.posicion}</td>
                                <td>{jugador.pais}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    )
  }
}
