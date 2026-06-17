const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        if(file.fieldname === 'imagen'){
            cb(null,'uploads/imagenes');
        }

        else if(file.fieldname === 'audio'){
            cb(null,'uploads/audios');
        }

    },

    filename:(req,file,cb)=>{

        const nombre = Date.now() + path.extname(file.originalname);

        cb(null,nombre);

    }

});


const upload = multer({ storage });

module.exports = upload;