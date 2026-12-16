# NEON STRIKE

Juego original de fútbol con coches en 3D, desarrollado con **Three.js**, **Rapier 3D** y **Vite**.

## Ejecutar en local

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre la dirección local que muestre Vite en el terminal.

## Controles

| Tecla / mando | Acción |
|---|---|
| W / ↑ | Acelerar |
| S / ↓ | Marcha atrás |
| A / ← / D / → | Girar |
| Espacio / A (mando) | Primer salto; pulsa de nuevo en el aire para dodge |
| Shift / B (mando) | Turbo |
| Control / X (mando) | Derrape |
| Q / E | Control de giro en el aire |
| C | Cambiar entre cámara del coche y de la pelota |
| R (entrenamiento) | Recolocar la pelota en el centro |
| P | Pausar |
| Stick izquierdo | Dirección y control aéreo |
| Gatillos LT / RT | Marcha atrás / aceleración |

El mando utiliza la Gamepad API del navegador. La asignación exacta puede variar según el dispositivo.

## Estructura

- `src/main.js`: escena 3D, interfaz, cámara, entrada y bucle de partida.
- `src/physics.js`: inicialización y actualización del mundo Rapier.
- `src/car.js`: cuerpo físico, aceleración, agarre, derrape y control aéreo.
- `src/ball.js`: cuerpo físico de la pelota.
- `src/boostPads.js`: recogida, recarga y enfriamiento de pads de turbo.
- `src/gameModes.js`: modos de juego y detección de goles.
- `index.html`: menú, HUD y estilos responsive.

## Estado de desarrollo

### Implementado

- Partido local 1 contra 1 contra IA básica.
- Entrenamiento libre sin rival ni cronómetro.
- Coche conducible con aceleración, frenado, dirección y turbo.
- Agarre lateral refinado y derrape con menor tracción.
- Control aéreo en pitch, yaw y roll.
- Primer salto y segundo salto/dodge direccional.
- Pelota 3D con colisiones, rebotes y rotación.
- Estadio, porterías, marcador, cronómetro y detección de goles.
- Cuenta atrás de saque, pausa, reinicio tras gol y cámara dinámica.
- Entrada de teclado y compatibilidad inicial con mandos.
- Simulación física fija a 60 Hz.
- Interfaz renovada con menú futurista y HUD adaptable a pantallas pequeñas.
- Pruebas unitarias para modos, goles y controles del coche.

### Próximas fases recomendadas

1. IA con posicionamiento, defensa, rotación y dificultad seleccionable.
2. Más estadios con geometría y colisiones propias.
3. Garaje con carrocerías, pinturas, ruedas y efectos originales.
4. Audio, efectos de impacto, partículas y repeticiones de goles.
5. Modos 2v2 y 3v3 locales.
6. Multijugador online con servidor autoritativo, salas, matchmaking, sincronización y reconexión.
7. Pruebas de equilibrio físico, rendimiento y compatibilidad en dispositivos reales.

## Compilar y probar

```bash
npm test
npm run build
```

El proyecto es independiente y no utiliza nombres, logotipos, modelos ni recursos propietarios de otros videojuegos.


## Mejoras de gameplay añadidas

- Seis pads de boost repartidos por las bandas del estadio.
- Los pads se recogen al pasar cerca, recargan hasta 35 puntos (sin superar 100) y reaparecen tras 8 segundos.
- Indicadores visuales animados muestran cuándo cada pad está disponible.
- La lógica de recogida está aislada y cubierta por pruebas automatizadas.

