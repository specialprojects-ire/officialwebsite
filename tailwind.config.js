/** Tailwind build config for the Trinethra website.
 *  Rebuild the stylesheet after changing classes in index.html:  npm run build:css
 */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                navy: { 950: '#1E3D16', 900: '#2A5918', 800: '#346A1F', 700: '#3D7A25' },
                brand: { 50: '#FFF5E8', 100: '#FFE8CC', 200: '#FFD19C', 300: '#FFB861', 400: '#FFA332', 500: '#FF9310', 600: '#E07E00', 700: '#A85800', 800: '#8C4A00' },
                saffron: { 400: '#8FE468', 500: '#61D933', 600: '#3A8A1C' },
            },
        },
    },
};
