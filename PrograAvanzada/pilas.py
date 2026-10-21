import json

# 1. Leer el archivo JSON
with open('datos.json', 'r', encoding='utf-8') as f:
  datos = json.load(f)

# 2. Construir la Pila
pila = []
for item in datos:
  pila.append(item)  # Push: apila al final

# 3. Uso en el problema (LIFO: El último en entrar sale primero)
while pila:
  elemento_actual = pila.pop()  # Pop: saca el elemento del tope
  print('Procesando de atrás hacia adelante:', elemento_actual)