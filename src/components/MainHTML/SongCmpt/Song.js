export default function Song({clase="song-tarjeta", claseMiniatura="miniatura", titulo, artista, album, duracion, img, children}){

    return(
        <>
            <article className={clase}>
                <img className={claseMiniatura} src={img} />
                <div className="datos-cancion">
                    <h5> {titulo} </h5>
                    <p>{artista}</p>
                    <p>{album}</p>
                    <p>{duracion}</p>
                    {children}
                </div>
            </article>            
        </>
    );
}