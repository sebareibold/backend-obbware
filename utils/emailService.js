const nodemailer = require('nodemailer');

// Configuración del transportador de Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail', // Puedes usar otros servicios o configurar SMTP directamente
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Función para enviar el correo de notificación
const sendContactNotificationEmail = async (name, email, message) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL, // Correo del administrador para recibir notificaciones
    subject: `Nuevo mensaje de contacto de ${name} - Landing Page`,
    html: `
      <p>Has recibido un nuevo mensaje del formulario de contacto de tu landing page:</p>
      <p><strong>Nombre:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${message}</p>
      <hr>
      <p>Este mensaje fue enviado desde la landing page de tu empresa de desarrollo de software.</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Contact notification email sent successfully.');
  } catch (error) {
    console.error('Error sending contact notification email:', error);
    // Dependiendo de la severidad, podrías querer relanzar el error o manejarlo de otra forma
    throw new Error('Failed to send contact notification email.');
  }
};

module.exports = {
  sendContactNotificationEmail,
};
