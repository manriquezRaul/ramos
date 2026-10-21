import json


# Definición del ADT con Contratos
class GestorInventarioADT:

  def __init__(self):
    self._elementos = []

  def agregar_elemento(self, item):
    # CONTRATO - Precondición: El item no puede ser nulo y debe tener ID
    assert item is not None, 'Error: El item es nulo'
    assert 'id' in item, 'Error: El item debe tener una clave ID'

    self._elementos.append(item)

    # CONTRATO - Postcondición: El elemento debe haberse guardado
    assert len(self._elementos) > 0


# 1. Leer el archivo JSON
with open('datos.json', 'r', encoding='utf-8') as f:
  datos = json.load(f)

# 2. Instanciar y aplicar el ADT respetando los contratos
gestor = GestorInventarioADT()
for item in datos:
  gestor.agregar_elemento(item)  # Aplicará los contratos automáticamente

print('Todos los elementos pasaron los contratos del ADT con éxito.')