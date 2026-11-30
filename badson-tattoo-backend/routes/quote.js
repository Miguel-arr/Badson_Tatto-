const express = require('express');
const { Resend } = require('resend');

const router = express.Router();
const resend = new Resend(process.env.RESEND_API_KEY);

router.post('/', async (req, res) => {
  const { name, phone, style, size, placement, idea } = req.body;

  if (!name || !phone || !idea) {
    return res.status(400).json({ error: 'Faltan campos obligatorios: name, phone, idea' });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Badson Tattoo <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL],
      subject: `🎨 Nueva cotización de ${name}`,
      html: `
        <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;background:#18181b;color:#fff;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <div style="background:#09090b;padding:32px 40px;border-bottom:2px solid #b91c1c;">
            <h1 style="margin:0;font-size:26px;font-weight:900;letter-spacing:-1px;">
              BADSON<span style="color:#b91c1c;">.TATTOO</span>
            </h1>
            <p style="margin:8px 0 0;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:2px;">
              Nueva solicitud de cotización
            </p>
          </div>

          <!-- Tabla de datos -->
          <div style="padding:32px 40px;">
            <table style="width:100%;border-collapse:collapse;">
              ${[
                ['Nombre',  name],
                ['WhatsApp', phone],
                ['Estilo',  style  || '—'],
                ['Tamaño',  size   || '—'],
                ['Zona',    placement || '—'],
              ].map(([label, value]) => `
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #27272a;color:#a1a1aa;font-size:12px;text-transform:uppercase;letter-spacing:1px;width:130px;">${label}</td>
                  <td style="padding:12px 0;border-bottom:1px solid #27272a;color:#fff;font-weight:600;">${value}</td>
                </tr>
              `).join('')}
            </table>

            <!-- Descripción -->
            <div style="margin-top:24px;padding:20px;background:#09090b;border-left:3px solid #b91c1c;">
              <p style="color:#a1a1aa;margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:2px;">Descripción</p>
              <p style="color:#fff;margin:0;line-height:1.7;">${idea}</p>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding:16px 40px;background:#09090b;text-align:center;border-top:1px solid #27272a;">
            <p style="color:#52525b;font-size:11px;margin:0;">
              Enviado desde badsontattoo.com · ${new Date().toLocaleDateString('es-CO', { dateStyle: 'long' })}
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ success: false, error: error.message });
    }

    console.log(`✅ Cotización enviada de ${name} — ID: ${data?.id}`);
    return res.json({ success: true, id: data?.id });

  } catch (err) {
    console.error('Error en /api/quote:', err);
    return res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

module.exports = router;
