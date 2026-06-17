const formulario = document.getElementById('formulario');
const galeria = document.getElementById('galeria');


// GUARDAR
formulario.addEventListener('submit', async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append(
        'titulo',
        document.getElementById('titulo').value
    );

    formData.append(
        'tags',
        document.getElementById('tags').value
    );

    formData.append(
        'tipo',
        document.getElementById('tipo').value
    );



    const imagen = document.getElementById('imagen').files[0];

    const audio = document.getElementById('audio').files[0];


    if (imagen) {

        formData.append('imagen', imagen);

    }

    if (audio) {

        formData.append('audio', audio);

    }


    const respuesta = await fetch('/api/multimedia', {

        method: 'POST',

        body: formData

    });


    const resultado = await respuesta.json();

    console.log(resultado);


    formulario.reset();

    obtenerArchivos();

});




// MOSTRAR
async function obtenerArchivos() {

    const respuesta = await fetch('/api/multimedia');

    const datos = await respuesta.json();


    galeria.innerHTML = '';


    datos.forEach(archivo => {

        galeria.innerHTML += `

        <div class="tarjeta">

            <h3>${archivo.titulo}</h3>

            <p>${archivo.tipo}</p>

            <p>${archivo.tags.join(' • ')}</p>

${

archivo.imagen

?

`<img src="${archivo.imagen}" width="220">`

:

''

}


${

archivo.audio

?

`

<audio controls>

<source src="${archivo.audio}">

</audio>

`

:

''

}

            <br><br>

            <button onclick="eliminarArchivo('${archivo._id}')">

                Eliminar

            </button>

        </div>

        <hr>

        `;

    });

}



// ELIMINAR
async function eliminarArchivo(id) {

    await fetch(`/api/multimedia/${id}`, {

        method: 'DELETE'

    });

    obtenerArchivos();

}



// CARGAR AL INICIO
obtenerArchivos();