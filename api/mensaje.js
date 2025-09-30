// /api/mensaje.js
export default function handler(req, res) {
  const now = new Date();

  // Fechas de los eventos (hora local Argentina/Uruguay GMT-3)
  const eventos = [
    {
      fecha: new Date('2025-10-01T20:00:00-03:00'),
      mensaje: `🎉 ¡Atención! 🎉 
Este miércoles 1 de octubre se realizará el sorteo para elegir quiénes podrán gastar la plata de Clemen. 💸`,
      mensajeEnHora: 'En unos minutos se realizará el sorteo 💸'
    },
    {
      fecha: new Date('2025-10-03T20:00:00-03:00'),
      mensaje: `🔥 25 USD 💰 premio y 7 USD 💸 entre todos los participantes en el nuevo evento de setups.
📍Toda la info en nuestro Discord: https://discord.com/invite/c13ement`,
      mensajeEnHora: 'En unos minutos comenzará el evento de setups 🔥'
    }
  ];

  let salida = 'No hay eventos programados 🎈';

  for (const evento of eventos) {
    const diff = evento.fecha - now; // diferencia en ms

    if (diff > 0) {
      // Antes del evento → mensaje + cuenta regresiva
      const totalSegundos = Math.floor(diff / 1000);
      const dias = Math.floor(totalSegundos / 86400);
      const horas = Math.floor((totalSegundos % 86400) / 3600);
      const minutos = Math.floor((totalSegundos % 3600) / 60);
      salida = `${evento.mensaje}\n ⏰ Faltan: ${dias} días, ${horas} horas y ${minutos} minutos`;
      break;
    } else if (diff <= 0 && diff > -3600000) {
      // Dentro de la hora del evento → mensaje “En unos minutos…”
      salida = evento.mensajeEnHora;
      break;
    } else if (diff <= -3600000) {
      // Después del evento → mensaje original sin cuenta regresiva
      salida = evento.mensaje;
    }
  }

  res.status(200).send(salida);
}
