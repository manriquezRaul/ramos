import json

# 1. Leer el archivo JSON
with open('datos.json', 'r', encoding='utf-8') as f:
  datos = json.load(f)

# 2. Construir la Tabla de Hash (Diccionario)
tabla_hash = {}
for item in datos:
  # CAMBIA 'id' por la clave única que te dé el profesor en el JSON
  clave = item['id']
  tabla_hash[clave] = item

# 3. Uso en el problema (Búsqueda en O(1) promedio)
id_a_buscar = 123  # CAMBIA por el ID que pida el problema
if id_a_buscar in tabla_hash:
  print('Encontrado:', tabla_hash[id_a_buscar])
else:
  print('No existe')