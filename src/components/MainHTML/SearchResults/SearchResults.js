import './SearchResults.css'

import Song from "../SongCmpt/Song";
import Area from "../Area/Area"

export default function SearchResults({canciones, metAddCancion, children}){

    return(
        <>{
            canciones.map(cancion => (
                <li key={cancion.id}>
                    <Area clase="song-area">
                        <Song titulo={cancion.titulo} artista={cancion.artista} album={cancion.album}
                            duracion={cancion.duracion} img={cancion.img} children={children}>
                        </Song>
                        <button className="btn-add-cancion btn-general" onClick={() => metAddCancion(cancion)}>
                            <svg width="15" height="15" viewBox="0 0 24 24"><path d="M4 12h16m-8-8v16" stroke={"#b1b1b1"} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            Agregar a Biblioteca 
                        </button>
                    </Area>
                </li>
            ))
            
        }
        </>
    );
}