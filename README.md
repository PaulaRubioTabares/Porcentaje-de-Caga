# React + Vite + Ts

# Practica con useState para mejorar el enfoque de una imagen de fond mediante dos botones:

-- El primero, BtnCarga, da inicio al cambio en el "blur" de la imagen de fondo mediante un "%" de carga utilizando la función setInterval que programa una tarea repetitiva cada 20 mili-segundos.

window.setInterval deja explícito que usamos el temporizador del navegador

-- El segundo botón se crea para devolver los valores a su estado inicial y volver a ver el efecto de blur

//------------------------------------------

Se usan tres useState, para tres valores que van cambiando y se deben volver a cargar en el Doom

-- Contador de 0 a 100 para mostrar el % de carga:
const [porcentaje, setPorcentaje] = useState(0);

-- Para mostrar mensaje carga completa en BtnVolver:  
 const [carga, setCarga] = useState(true);

-- Para cambiar el valor que va a tener el blur del fondo:
const [fondo, setFondo] = useState(`blur(3rem)`);

//------------------------------------------

Manejando los cambios de estado en el if
if (percent > 100) {...}
else {...}

Dependiendo sea el caso, si la carga llegó o no al 100%

//------------------------------------------

Si se llega a crear más contenido en la página, como añadir pages entonces se debe hacer que "componente se desmonte" esto mediante un useEffect con un **clearInterval**:

-- Algo así:

useEffect(() => {
return () => {
if (intervalRef.current !== null) {
window.clearInterval(intervalRef.current);
intervalRef.current = null;
}
};
}, []);

Sin el useEffect de limpieza, el setInterval no se entera de que la pantalla ya no existe: sigue disparándose cada 20 ms en segundo plano, gastando memoria/CPU e intentando actualizar estados de algo que ya se fue.
