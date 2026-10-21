import heapq
import json
from itertools import count
from pathlib import Path

class ColaPrioridad:
    def __init__(self):
        self.heap = []
        self.ids_registrados = set()
        self.orden = count()

        ruta = Path(__file__).with_name("pacientes1.json")
        with ruta.open(encoding="utf-8") as archivo:
            pacientes = json.load(archivo)["pacientes"]

        for paciente in pacientes:
            self.insertar_paciente(paciente)

    def insertar_paciente(self, paciente):
        identificador = paciente["id"]
        nombre = paciente["nombre"].strip()
        prioridad = paciente["prioridad"]

        if not isinstance(identificador, int) or isinstance(identificador, bool):
            raise ValueError("El identificador debe ser un número entero.")
        if identificador in self.ids_registrados:
            raise ValueError(f"El identificador {identificador} ya está registrado.")
        if not nombre:
            raise ValueError("El nombre no puede estar vacío.")
        if (
            not isinstance(prioridad, int)
            or isinstance(prioridad, bool)
            or prioridad not in range(1, 6)
        ):
            raise ValueError("La prioridad debe ser un número entre 1 y 5.")

        paciente = {"id": identificador, "nombre": nombre, "prioridad": prioridad}
        heapq.heappush(self.heap, (-prioridad, next(self.orden), paciente))
        self.ids_registrados.add(identificador)

    def consultar_proximo_paciente(self):
        if not self.heap:
            return None
        return self.heap[0][2]

    def atender_paciente(self):
        if not self.heap:
            return None
        return heapq.heappop(self.heap)[2]

    def mostrar_pacientes_por_prioridad(self):
        if not self.heap:
            print("No hay pacientes en la cola.")
            return

        print("Pacientes por prioridad:")
        for _, _, paciente in sorted(self.heap):
            print(
                f'ID: {paciente["id"]}, Nombre: {paciente["nombre"]}, '
                f'Prioridad: {paciente["prioridad"]}'
            )

    def menu(self):
        while True:
            print("\n1. Registrar paciente")
            print("2. Consultar próximo paciente")
            print("3. Atender próximo paciente")
            print("4. Mostrar pacientes por prioridad")
            print("5. Salir")
            opcion = input("Ingrese una opción: ").strip()

            if opcion == "1":
                try:
                    paciente = {
                        "id": int(input("Ingrese el identificador: ")),
                        "nombre": input("Ingrese el nombre: "),
                        "prioridad": int(input("Ingrese la prioridad (1-5): ")),
                    }
                    self.insertar_paciente(paciente)
                    print("Paciente registrado correctamente.")
                except ValueError as error:
                    print(f"No se pudo registrar el paciente: {error}")
            elif opcion == "2":
                paciente = self.consultar_proximo_paciente()
                if paciente is None:
                    print("No hay pacientes en la cola.")
                else:
                    print("Próximo paciente:")
                    self._mostrar_paciente(paciente)
            elif opcion == "3":
                paciente = self.atender_paciente()
                if paciente is None:
                    print("No hay pacientes en la cola.")
                else:
                    print("Paciente atendido:")
                    self._mostrar_paciente(paciente)
            elif opcion == "4":
                self.mostrar_pacientes_por_prioridad()
            elif opcion == "5":
                print("Saliendo del programa.")
                break
            else:
                print("Opción no válida. Intente nuevamente.")

    @staticmethod
    def _mostrar_paciente(paciente):
        print(
            f'ID: {paciente["id"]}, Nombre: {paciente["nombre"]}, '
            f'Prioridad: {paciente["prioridad"]}'
        )


if __name__ == "__main__":
    ColaPrioridad().menu()
