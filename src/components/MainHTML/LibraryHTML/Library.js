import './Library.css'

import Song from "../SongCmpt/Song";
import Area from "../Area/Area"

export default function Library({atrBiblioteca, metRemoveCancion}){

    return(
        <>{
            (atrBiblioteca.map((cancion) => (
                <li key={cancion.id}>
                    <Area clase="song-area">
                        <Song titulo={cancion.titulo} artista={cancion.artista}
                                album={cancion.album} duracion={cancion.duracion} img={cancion.img}
                        />
                        <button className="btn-quitar-cancion btn-general" onClick={() => metRemoveCancion(cancion)}>
                            <svg width="18px" height="18px" viewBox="0 0 32 32" fill={"#b1b1b1"}><path d="M16 0c8.844 0 16 7.156 16 16s-7.156 16-16 16S0 24.844 0 16 7.156 0 16 0m0 30.031c7.719 0 14-6.313 14-14.031S23.719 2 16 2 2 8.281 2 16s6.281 14.031 14 14.031M14.906 17H9c-.563 0-1-.438-1-1s.438-1 1-1h14c.563 0 1 .438 1 1s-.438 1-1 1z"/></svg>
                        </button>
                    </Area>
                </li>
            ))
            )
            
        }
        </>
    );
}