# Portafolio de Santiago Cortiñas

https://santicortinas.vercel.app

Una cancha de pádel vista desde arriba: la pelota rebota en las letras y el mouse es la paleta. En español e inglés, con modo claro y oscuro.

## Correrlo

```
npm install
npm run dev
npm test
```

## Sumar un proyecto

1. Guardar las capturas en `public/proyectos` (webp, 1440 × 900 o de celular).
2. Agregar una entrada en `contenido/proyectos.ts`.

La portada, su página, el mapa del sitio y la lista de tecnologías se completan solos. Una tecnología nueva se agrega en `contenido/textos.ts`.

## Dónde está cada cosa

| Carpeta | Qué tiene |
|---|---|
| `contenido` | Textos en los dos idiomas y proyectos |
| `componentes` | Cancha, selector de vistas, lupa de tecnologías, tema e idioma |
| `lib/fisica.ts` | Rebotes de la pelota, con prueba en `pruebas` |
| `cv` | Fuente de los CV; los PDF están en `public/cv` |

Hecho con Next.js, React y TypeScript, sin librerías de estilos ni de animación.
