const getPelicula= async () =>{
    const id = new URLSearchParams(window.location.search).get('id');
    const response= await fetch (`https://oaemdl.es/cinestar_sweb_php/peliculas/${id}`);
    if (response.status === 200){
        let pelicula = await response.json();
        pelicula = pelicula.data
        let html = `
        <br/><h1>Cartelera</h1><br/>
        <div class="contenido-pelicula">
            <div class="datos-pelicula">
                <h2>${pelicula.Titulo}</h2>
                <p></p>
                <br/>
                <div class="tabla">
                    <div class="fila">
                        <div class="celda-titulo">Título Original :</div>
                        <div class="celda">${pelicula.TituloOriginal || pelicula.Titulo}</div>
                    </div>
                    <div class="fila">
                        <div class="celda-titulo">Estreno :</div>
                        <div class="celda">${pelicula.FechaEstreno || 'Próximamente'}</div>
                    </div>
                    <div class="fila">
                        <div class="celda-titulo">Género :</div>
                        <div class="celda">${pelicula.Genero || pelicula.Geneross}</div>
                    </div>
                    <div class="fila">
                        <div class="celda-titulo">Director :</div>
                        <div class="celda">${pelicula.Director || 'No disponible'}</div>
                    </div>
                    <div class="fila">
                        <div class="celda-titulo">Reparto :</div>
                        <div class="celda">${pelicula.Reparto || 'No disponible'}</div>
                    </div>
                </div>
            </div>
            <img src="img/pelicula/${pelicula.id}.jpg" width="160" height="226" alt="${pelicula.Titulo}"><br/><br/>
            <div class="pelicula-video">
                <iframe width="560" height="315" src="https://www.youtube.com/embed/${pelicula.Link}" frameborder="0" allowfullscreen></iframe>
            </div>
        </div>
        `;

        document.getElementById('contenido-interno').innerHTML = html;
    } else {
        console.error('Error al obtener la película. Código de estado:', response.status);
    }
};

getPelicula();
