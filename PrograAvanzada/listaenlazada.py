import json


# Definición del Nodo (Copia esto tal cual a tu examen)
class Nodo:

  def __init__(self, dato):
    self.dato = dato
    self.siguiente = None


# 1. Leer el archivo JSON
with open('datos.json', 'r', encoding='utf-8') as f:
  datos = json.load(f)

# 2. Construir la Lista Enlazada cargando del JSON
cabeza = None
for item in datos:
  nuevo_nodo = Nodo(item)
  nuevo_nodo.siguiente = cabeza
  cabeza = nuevo_nodo  # Inserción al inicio en O(1)

# 3. Recorrer la Lista Enlazada para resolver el problema
actual = cabeza
while actual is not None:
  print('Dato en el nodo:', actual.dato)  # Haz algo con actual.dato
  actual = actual.siguiente