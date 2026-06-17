const express = require('express');
const router = express.Router();

const fs = require('fs');
const path = require('path');

const Multimedia = require('../models/Multimedia');
const upload = require('../config/multerConfig');



// ======================
// GET
// ======================

router.get('/', async (req, res) => {

    try {

        const archivos = await Multimedia.find().sort({ fecha: -1 });

        res.json(archivos);

    } catch (error) {

        res.status(500).json({

            mensaje: error.message

        });

    }

});



// ======================
// POST
// ======================

router.post(

'/',

upload.fields([

{ name:'imagen', maxCount:1 },

{ name:'audio', maxCount:1 }

]),

async(req,res)=>{

try{

const { titulo, tipo, tags } = req.body;


if(!titulo || !tipo){

return res.status(400).json({

mensaje:'Faltan datos'

});

}


const imagen =

req.files && req.files.imagen

? '/uploads/imagenes/' + req.files.imagen[0].filename

: '';



const audio =

req.files && req.files.audio

? '/uploads/audios/' + req.files.audio[0].filename

: '';

const arregloTags =

tags

? tags.split(',').map(tag => tag.trim())

: [];

const nuevo = new Multimedia({

titulo,

tipo,

imagen,

audio,

tags: arregloTags

});


await nuevo.save();


res.status(201).json({

mensaje:'Guardado correctamente',

nuevo

});


}

catch(error){

console.log(error);

res.status(500).json({

mensaje:error.message

});

}

}

);




// ======================
// DELETE
// ======================

router.delete('/:id', async (req, res) => {

    try {

        const archivo = await Multimedia.findById(req.params.id);

        if (!archivo) {

            return res.status(404).json({

                mensaje: 'No encontrado'

            });

        }


        // BORRAR IMAGEN

        if (archivo.imagen) {

            const rutaImagen = path.join(

                __dirname,

                '..',

                archivo.imagen

            );

            if (fs.existsSync(rutaImagen)) {

                fs.unlinkSync(rutaImagen);

            }

        }



        // BORRAR AUDIO

        if (archivo.audio) {

            const rutaAudio = path.join(

                __dirname,

                '..',

                archivo.audio

            );

            if (fs.existsSync(rutaAudio)) {

                fs.unlinkSync(rutaAudio);

            }

        }



        // BORRAR DOCUMENTO DE MONGODB

        await Multimedia.findByIdAndDelete(req.params.id);



        res.json({

            mensaje: 'Archivo eliminado correctamente'

        });

    }

    catch (error) {

        res.status(500).json({

            mensaje: error.message

        });

    }

});



// ======================
// PUT
// ======================

router.put('/:id', async (req, res) => {

    try {

        const actualizar = await Multimedia.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json(actualizar);

    }

    catch (error) {

        res.status(500).json({

            mensaje: error.message

        });

    }

});



module.exports = router;