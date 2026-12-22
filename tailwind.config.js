// Configuración de Tailwind de Txerrera Estudio Creativo.
// Solo hace falta para volver a generar estilos.css si se cambian clases en index.html:
//   npx tailwindcss@3 -c tailwind.config.js -i entrada.css -o estilos.css --minify
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      // Paleta del briefing de Txerrera
      colors: {
        tinta: '#1B1B1F',     // textos, títulos y botones principales
        papel: '#FAFAF7',     // fondo general («mucho blanco»)
        blanco: '#FFFFFF',    // tarjetas
        acento: {
          DEFAULT: '#FF5A4E', // coral intenso: acento, íconos, títulos grandes, botón confirmar
          texto: '#B8352A',   // coral oscuro para letra pequeña sobre blanco (contraste 5,6 a 1)
        },
        petroleo: '#2F6F73',  // estados positivos: «Con cupo», «En tu consulta», éxito
        mostaza: '#F2C14E',   // avisos
      },
      fontFamily: {
        titulo: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        texto: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
