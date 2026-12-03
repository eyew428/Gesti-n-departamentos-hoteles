import { prismaDB } from "../bin/prisma.js";


export async function getInmuebles(req, res) {
  const inmuebles = await prismaDB.inmueble.findMany();
    res.json(inmuebles);
}

export async function getInmueble(req, res) {
    const id = req.params.id;
    const place = await prismaDB.inmueble.findUnique({
      where: { id: id }, include: {detalles: true}
    })
    if(!place) return res.status(404).json({message: "Inmueble no encontrado"})
    
    res.json(place)
}

export async function createInmueble(req, res) {
  const nuevoInmueble = req.body;
  if (!nuevoInmueble)
    return res.status(400).json({ message: "Falta info del inmueble" });

  await prismaDB.inmueble.create({
    data: {
      nombre: nuevoInmueble.nombre,
      precio: nuevoInmueble.precio,
      ubicacion: nuevoInmueble.ubicacion,
    },
  });
  res.status(201).json({ message: "Inmueble registrado" });
}

export async function crearAlquiler(req, res) {
  const nuevoInmueble = req.body;
  if (!nuevoInmueble)
    return res.status(400).json({ message: "Falta info del inmueble" });

  await prismaDB.alquiler.create({
    data: {
      clienteId: nuevoInmueble.clienteId,
      fecha: nuevoInmueble.fecha,
      impuesto: 0,
      detalles: {create: { cantidad: 1, precio: nuevoInmueble.precio, inmuebleId: nuevoInmueble.inmuebleId }}

    },
  });
  res.status(201).json({ message: "Alquiler registrado" });
}
