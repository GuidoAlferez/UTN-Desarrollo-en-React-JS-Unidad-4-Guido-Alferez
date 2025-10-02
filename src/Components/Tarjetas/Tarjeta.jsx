import './Tarjetas.css'

function Tarjeta(props){
    return(
        <div >

            <div class="tarjeta">
                <h2 class="name">{props.name}</h2>
                <p class="profecion">{props.profecion}</p>
                <img id="image" src= {props.src} alt="imagen" />
                <p class="description">{props.description}</p>
            </div>
        </div>
    )
}


export default Tarjeta