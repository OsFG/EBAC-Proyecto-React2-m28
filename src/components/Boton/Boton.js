import './Boton.css';

export default function Boton({clase="btn-general", children}){

    return(
        <button className={clase}>
            {children}           
        </button>
    );
}