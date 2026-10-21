import json

# 1. Leer el archivo JSON (ya viene como una lista/array)
with open('datos.json', 'r', encoding='utf-8') as f:
  datos = json.load(f)

# 2. Uso directo como Array
# Acceso por índice O(1)
if len(datos) > 0:
  print('Primer elemento:', datos[0])

# Recorrido lineal tradicional
for i in range(len(datos)):
  elemento = datos[i]
  # CAMBIA 'estado' por la condición que te pida el profesor
  if elemento.get('estado') == 'activo':
    print(f'Índice {i}:', elemento)