const mongoose = require('mongoose');

const multimediaSchema = new mongoose.Schema({

    titulo:{

        type:String,

        required:true

    },

    tipo:{

        type:String,

        required:true

    },

    imagen:{

        type:String,

        default:''

    },

    audio:{

        type:String,

        default:''

    },

    fecha:{

        type:Date,

        default:Date.now

    }

});

module.exports = mongoose.model('Multimedia', multimediaSchema);