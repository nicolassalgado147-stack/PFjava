// routes/reportes.js

const express = require('express');
// 1. Inicializar el Router de Express
const router = express.Router(); 

// Módulos necesarios
const PDFDocument = require('pdfkit');
const fs = require('fs');
const nodemailer = require('nodemailer'); 

// --- 1. CONFIGURACIÓN DEL CORREO (TRANSPORTADOR SMTP) ---

const transporter = nodemailer.createTransport({
    service: 'gmail', 
    auth: {
        // Tu dirección de correo (debe ser la misma que usas en mailOptions.from)
        user: 'nicolassalgado147@gmail.com', 
        // Tu contraseña de aplicación de 16 caracteres
        pass: 'xjtq tlkw gcro zseb' 
    }
});


// --- 2. FUNCIÓN DE GENERACIÓN DE PDF Y ENCRIPTACIÓN (Paso 4) ---

/**
 * Genera un archivo PDF con los datos proporcionados, lo encripta
 * con una contraseña y lo guarda temporalmente en el servidor.
 */
function generateEncryptedPDF(data, password, filename, callback) {
    const doc = new PDFDocument({
        permissions: {
            modifying: false,
            copying: false,
        },
        // --- ¡AÑADE ESTAS DOS LÍNEAS! ---
        userPassword: password,   // La contraseña para abrir el PDF
        ownerPassword: password,  // La contraseña para cambiar los permisos (opcional)
        // ----------------------------------
    });

    // 3. Escribir el contenido del PDF
    doc.fontSize(20).text('Reporte Hospitalario Detallado', { align: 'center' });
    doc.fontSize(14).moveDown();
    doc.text(`Reporte generado el: ${new Date().toLocaleDateString()}`);
    doc.moveDown(1);
    
    // Bucle para añadir cada elemento de la data
    doc.fontSize(12).text('--- Detalles de la Data ---');
    doc.moveDown(0.5);

    data.forEach((item, index) => {
        doc.text(`Registro #${index + 1}:`);
        // Adaptamos el formato aquí
        if (item.nombre && item.id) {
            doc.text(`   Nombre: ${item.nombre}, ID: ${item.id}, Edad: ${item.edad}`);
        } else {
             // Si el objeto no tiene el formato esperado, mostramos el JSON completo
            doc.text(`   Datos: ${JSON.stringify(item)}`);
        }
        
        doc.moveDown(0.5);
    });

    // 4. Guardar el PDF en un archivo temporal
    const filePath = `./${filename}`;
    const stream = fs.createWriteStream(filePath);
    
    stream.on('finish', () => callback(null, filePath));
    stream.on('error', (err) => callback(err));

    doc.pipe(stream);
    doc.end();
}


// --- 3. ENDPOINT PARA GENERAR Y ENVIAR EL REPORTE (router.post('/send', ...)) ---

router.post('/send', async (req, res) => {
    // 1. Obtención y Validación de Datos (email, password)
    const { email, password } = req.body; 

    if (!email || !password) {
        return res.status(400).send('Se requiere email y contraseña para el PDF.');
    }
    
    // ** 2. SIMULACIÓN/OBTENCIÓN DE DATOS DE LA BD **
    // ESTA ES LA SIMULACIÓN. Debes reemplazar esto con la LÓGICA DE CONSULTA a tu DB.
    // La variable que se pasa a generateEncryptedPDF debe llamarse 'pacientesData'.
    const pacientesData = [
        { id: 1, nombre: 'Ana García', edad: 45 },
        { id: 2, nombre: 'Luis Pérez', edad: 32 }
    ];
    // ** FIN SIMULACIÓN **
    
    // (*** NOTA: Eliminé el bucle 'data.forEach((paciente) => {...})' que estaba mal ubicado ***)

    const pdfFilename = 'reporte_pacientes_' + Date.now() + '.pdf';

    try {
        // 3. Genera el PDF encriptado
        generateEncryptedPDF(pacientesData, password, pdfFilename, async (err, filePath) => {
            if (err) {
                console.error('Error al generar el PDF:', err);
                return res.status(500).send('Error al generar el PDF.');
            }

            // 4. Configura las Opciones de Correo (mailOptions)
            const mailOptions = {
                from: 'nicolassalgado147@gmail.com',
                to: email, // El correo seleccionado por el usuario
                subject: 'Reporte Hospitalario Encriptado',
                html: `
                    <p>Adjunto se encuentra el reporte solicitado.</p> 
                    <p>La contraseña para abrir el archivo PDF es: <strong>${password}</strong>.</p>
                `,
                attachments: [
                    {
                        filename: pdfFilename,
                        path: filePath // Ruta del archivo generado en el servidor
                    }
                ]
            };

            // 5. Envía el Correo
            try {
                const info = await transporter.sendMail(mailOptions);
                
                // 6. Limpia el Archivo Temporal del Servidor
                fs.unlinkSync(filePath); 
                
                // 7. Respuesta Exitosa
                res.send(`PDF generado y enviado a ${email} exitosamente. ID de mensaje: ${info.messageId}`);
                
            } catch (mailError) {
                console.error('Error al enviar el correo:', mailError);
                // Si falla el envío, limpiamos el archivo antes de responder el error
                fs.unlinkSync(filePath); 
                res.status(500).send('Error al enviar el correo. Verifica las credenciales SMTP.');
            }
        });
    } catch (error) {
        console.error('Error general del servidor:', error);
        res.status(500).send('Error en el servidor al procesar la solicitud.');
    }
});


module.exports = router;