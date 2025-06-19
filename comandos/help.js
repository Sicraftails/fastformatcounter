module.exports = () => {
  console.log(`
COMANDOS DISPONIBLES
────────────────────────────
Al presionar ENTER, digitas una nueva entrada de informe, enumerando automáticamente de forma ascendente.
Al escribir un número y presionar ENTER después, digitarás un informe con el número especificado.

Más comandos:

c !    → Especifica un solo informe a registrar colocando el número y formato deseado.
conf   → Configura la cantidad de dígitos y el formato del nombre del informe.
d      → Borra la línea de mayor numeración.
dd     → Duplica el último título del informe.
db     → Muestra los últimos 50 informes guardados en la base de datos.
del    → Elimina todas las filas de la tabla. ¡Usar con precaución!
exp    → Exporta todas las filas a un archivo CSV (compatible con Excel) para su posterior edición.
f      → Alterna la etiqueta de (FALTA) en el informe actual.
manual!→ Accede a un modo de escritura manual, similar al comando "c", pero sin volver a escribir el comando.
s      → Muestra la última línea escrita (último informe guardado).
z !    → Elimina la última entrada escrita por el usuario.
help   → Muestra esta guía rápida de comandos.
────────────────────────────
`);
};