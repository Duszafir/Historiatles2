import Club from "../models/clubModel.js"

export async function getAll(req,res) {
    try {
        const clubs = await Club.find()
        res.status(200).json({Mensaje: 'Clubes encontrados', Clubes: clubs})
    } catch(err){console.log(err)}
}

export async function getClub(req,res) {
    try {
        const id = req.params.id;
        const club = await Club.findById(id);
        if (!club) return res.status(404).json({Mensaje: 'Club no encontrado'})
        res.status(200).json({Mensaje: 'Club encontrado', Club: club});
    } catch (err){console.log(err)}
}

export async function createClub(req,res) {
    try {
        const {name, image} = req.body;
        const newClub = new Club({name,image});
        const savedClub = await newClub.save()
        
        res.status(201).json({Mensaje: 'Club creado exitosamente', Club: savedClub})
    } catch(err){console.log(err)}
}

export async function deleteClub(req,res) {
    try {
        const deletedClub = await Club.findByIdAndDelete(req.params.id)
        if (!deletedClub) return res.status(404).json({Mensaje: 'Club no encontrado'});
        res.status(200).json({Mensaje:'Club eliminado correctamente', Club: deletedClub});
    } catch(err){console.log(err)}
}

export async function updateClub(req,res) {
    try {
        const updatedClub = await Club.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if (!updatedClub) return res.status(404).json({Mensaje: 'Club no encontrado'});
        res.status(200).json({Mensaje:'Club actualizado correctamente', Club: updatedClub});
    } catch(err){console.log(err)}
}