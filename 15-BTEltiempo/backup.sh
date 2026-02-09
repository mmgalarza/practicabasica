#!/bin/bash

PROYECTO="eltiempo"
CARPETA_DESTINO="/mnt/cursomartin/backup/$PROYECTO"
CARPETA_ORIGEN="."

# Crear carpeta si no existe
mkdir -p "$CARPETA_DESTINO"

# Generar timestamp (formato: 2024-01-28_15-30-45)
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")

# Crear 7z (instalar p7zip-full si no lo tienes: sudo apt install p7zip-full)
7z a -t7z "$CARPETA_DESTINO/${PROYECTO}_${TIMESTAMP}.7z" "$CARPETA_ORIGEN" -x!node_modules -mx=1

echo "Backup creado en $CARPETA_DESTINO/${PROYECTO}_${TIMESTAMP}.7z"
read -p "Presiona Enter para continuar..."