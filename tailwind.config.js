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
                navy: { 950: '#1E3D16', 900: '#3F752B', 800: '#4A8534', 700: '#569540' },
                brand: { 50: '#FFF4E5', 100: '#FFE6C7', 200: '#FFCC8F', 300: '#FFB054', 400: '#FF9E26', 500: '#FF8C00', 600: '#D97400', 700: '#A85800', 800: '#8C4A00' },
                saffron: { 400: '#8FCE63', 500: '#7AC44B', 600: '#3F6F22' },
            },
        },
    },
};
