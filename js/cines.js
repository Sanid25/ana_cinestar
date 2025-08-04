const getCines = async () => {
    const response = await fetch('https://oaemdl.es/cinestar_sweb_php/cines');
    if(response.status === 200){
        const cines = await response.json();
        let html = '<br/><h1>Nuestros Cines</h1><br/>';
        cines.data.forEach(cine =>{
           html += `
            <div class="contenido-cine">
                <img src="img/cine/${cine.id}.1.jpg" width="227" height="150" alt="${cine.RazonSocial}">
                <div class="datos-cine">
                    <h4>${cine.RazonSocial}</h4><br/>
                    <span>${cine.Direccion}<br/><br/>Teléfono: ${cine.Telefono || 'No disponible'}</span>
                </div>
            </div>
            <br/>
            <a href="cine.html?id=${cine.id}">
                <img src="img/varios/ico-info2.png" width="150" height="50" alt="Más información">
            </a>
            `;
        });
        document.getElementById('contenido-interno').innerHTML = html;
        }
    };
    getCines();
