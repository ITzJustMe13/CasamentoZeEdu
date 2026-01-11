/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				'wedding-gold': '#C5A065',  
                // Antes era #255946 , #122B22     
				'wedding-green': '#091511ff',
				'wedding-terracotta': '#C75B39', 
				'wedding-cream': '#F2EFE9',
                'wedding-vivid-green': '#255946',
				'wedding-shiny-gold': '#E6C88A',
			},
            backgroundImage: {
                'metallic-gold': 'linear-gradient(to bottom right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c)',
            },
            fontFamily: {
                // Great vibes , Exmouth
				'heading': ['"Bailenson"', 'sans-serif'],
				'body': ['"Montserrat"', 'sans-serif'],
			},
            dropShadow: {
                'glow': '0 0 15px rgba(197, 160, 101, 0.4)',
                'neon': '0 0 30px rgba(230, 200, 138, 0.6)', 
            },
            animation: {
                // ANIMAÇÕES DE DESENHO (NOVAS)
                'draw-stroke': 'draw 5s ease-out forwards',
                'fill-color': 'fillIn 2s ease-out forwards 4s', // Começa depois do desenho acabar
                
                'room-reveal': 'reveal 4s ease-out forwards 2s', 
                'cinematic-zoom': 'zoomOut 12s ease-out forwards', 
                'float-particle': 'floatUp 10s linear infinite',
            },
            keyframes: {
                // O segredo do desenho: move o traço tracejado
                draw: {
                    '0%': { strokeDashoffset: '1000' },
                    '100%': { strokeDashoffset: '0' },
                },
                fillIn: {
                    '0%': { fillOpacity: '0' },
                    '100%': { fillOpacity: '1' },
                },
                reveal: {
                    '0%': { opacity: '1' }, 
                    '100%': { opacity: '0' }, 
                },
                zoomOut: {
                    '0%': { transform: 'scale(1.15)' },
                    '100%': { transform: 'scale(1)' },
                },
                floatUp: {
                    '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0' },
                    '20%': { opacity: '1' },
                    '80%': { opacity: '0.5' },
                    '100%': { transform: 'translateY(-10vh) scale(1)', opacity: '0' },
                }
            }
		},
	},
	plugins: [],
}