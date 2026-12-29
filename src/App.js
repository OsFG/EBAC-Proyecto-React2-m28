import './App.css';
import Main from './components/MainHTML/Main';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import { useEffect, useState } from 'react';
import portada1 from './assets/playlist-electronico.jpg';
import portada2 from './assets/playlist-rock.jpg';
import portada3 from './assets/playlist-urbano.jpg';
import bannerAlter from './assets/portada2.jpg';

function App() {
  
  const [canciones, setCanciones] = useState(
    [
      {id: 1, titulo: "Somethinggreater", artista: "Parcels", album: "Day/Night", duracion:"3:24", img:portada1},
      {id: 2, titulo: "Noches de neón", artista: "Artista Desconocido", album: "Álbum Desconocido", duracion:"5:01", img:bannerAlter},
      {id: 3, titulo: "Aún estás en mis sueños", artista: "Rata Blanca", album: "Rata Blanca", duracion:"2:56", img:portada2},
      {id: 4, titulo: "Radom", artista: "Artista Desconocido", album: "Álbum Desconocido", duracion:"4:12", img:portada3},
    ]
  );
  const [biblioteca, setBiblioteca] = useState([]);

  useEffect(() => {
    console.log("¡Biblioteca actualizada!");
    }, 
    [biblioteca]
  )

  const agregarCancionesLibrary = (cancion) => {
    setBiblioteca((cancionesEnBiblioteca) =>
      cancionesEnBiblioteca.some((cancionAgregada) => cancionAgregada.id === cancion.id) 
        ? cancionesEnBiblioteca : [...cancionesEnBiblioteca, cancion]
    )
  }

  const quitarCancionesLibrary = (cancion) => {
    setBiblioteca((cancionesEnBiblioteca) =>
      cancionesEnBiblioteca.filter((item) => item.id !== cancion.id)
    );
  };

  return (
    <div className="App">
      <Header />
      <Main canciones={canciones} atrBiblioteca={biblioteca}
            metAddCancion={agregarCancionesLibrary} metRemoveCancion={quitarCancionesLibrary} />
      <Footer />
    </div>
  );
}

export default App;
