# FastFormatCounter

Numera títulos de informes desde la terminal. Define el formato una vez, pulsa <kbd>Enter</kbd> para registrar cada título y exporta la lista a CSV cuando la necesites.

```text
INFORME N° 001-2026/OPMI
INFORME N° 002-2026/OPMI
INFORME N° 003-2026/OPMI
```

## Instalación

Necesitas [Node.js](https://nodejs.org/) con npm y [Git](https://git-scm.com/).

```bash
git clone https://github.com/Sicraftails/fastformatcounter.git
cd fastformatcounter
npm ci
node index.js
```

## Tu primer informe

1. Escribe `conf`, elige `1` e introduce `INFORME N° ?-2026/OPMI`. El signo `?` indica dónde va el número.
2. Vuelve a escribir `conf`, elige `2` e introduce `3` para usar un mínimo de tres dígitos.
3. Pulsa <kbd>Enter</kbd> con la línea vacía para guardar el primer título. Cada pulsación genera el siguiente.

> [!TIP]
> Si ya vas por el informe 42, escribe `42` y pulsa <kbd>Enter</kbd> para registrarlo. La numeración automática continúa a partir del número más alto guardado.

## Comandos frecuentes

| Comando | Acción |
| --- | --- |
| `conf` | Cambia el formato o la cantidad mínima de dígitos. |
| `c` | Registra un título con un formato especial sin cambiar la configuración. |
| `dd` | Duplica el título de mayor numeración y añade un sufijo como `(2)`. |
| `f` | Añade o quita la marca `(FALTA)` del título de mayor numeración. |
| `db` | Muestra hasta 50 títulos con los números más altos. |
| `exp` | Exporta todos los títulos a `Desktop/informes_export.csv` en tu carpeta de usuario. |
| `help` | Muestra todos los comandos disponibles. |

Los títulos y la configuración se guardan en `mydata.db`, una base de datos SQLite que se crea en la carpeta desde la que ejecutas el programa.

---

[Licencia MIT](LICENSE) · Sicraft
