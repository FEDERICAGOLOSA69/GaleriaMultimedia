const formulario = document.getElementById('formulario');
const galeria = document.getElementById('galeria');
const buscador = document.getElementById('buscador');

buscador.addEventListener('input', () => {

    obtenerArchivos(
        buscador.value.toLowerCase()
    );

});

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
async function obtenerArchivos(filtro = '') {

    const respuesta = await fetch('/api/multimedia');

    const datos = await respuesta.json();


    galeria.innerHTML = '';


    datos.forEach(archivo => {

        const coincide =

archivo.titulo.toLowerCase().includes(filtro)

||

archivo.tags.join(' ').toLowerCase().includes(filtro);


if (!coincide && filtro !== '') return;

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

<button onclick="editarArchivo(
'${archivo._id}',
'${archivo.titulo}'
)">

Editar

</button>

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

async function editarArchivo(id, tituloActual){

const nuevoTitulo = prompt(

'Nuevo título:',

tituloActual

);


if(!nuevoTitulo) return;


await fetch(`/api/multimedia/${id}`,{

method:'PUT',

headers:{

'Content-Type':'application/json'

},

body:JSON.stringify({

titulo:nuevoTitulo

})

});


obtenerArchivos();

}

// CARGAR AL INICIO
obtenerArchivos();