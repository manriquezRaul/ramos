import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import java.io.FileReader;
import java.util.HashMap;
import java.util.Map;

public class main {
    public static void main(String[] args) {
        Map<String, terreno> terrenoMap = new HashMap<>();

        JSON json = new JSON();
        terreno t1 = new terreno(json.getAgricola(), json.getAnimal());
        terrenoMap.put("t1", t1);
    }
}

class JSON {
    private int[] agricola;
    private int[] animal;

    public JSON() {
        try {
            Object o = new JSONParser().parse(new FileReader("C:\\Users\\Usuario\\Documents\\PrograAvanzada\\src\\PrograAvanzada\\terrenos.json"));
            JSONObject j = (JSONObject) o;

            int papas_hectareas = ((Number) j.get("papas_hectareas")).intValue();
            int manzanos_cantidad = ((Number) j.get("manzanos_cantidad")).intValue();
            int alfalfa_hectareas = ((Number) j.get("alfalfa_hectareas")).intValue();
            int vacas = ((Number) j.get("vacas")).intValue();
            int ovejas = ((Number) j.get("ovejas")).intValue();
            int ciervos = ((Number) j.get("ciervos")).intValue();

            this.agricola = new int[] { papas_hectareas, manzanos_cantidad, alfalfa_hectareas };
            this.animal = new int[] { vacas, ovejas, ciervos };
        } catch (Exception e) {
            throw new RuntimeException("Error al leer el JSON de terrenos", e);
        }
    }

    public int[] getAgricola() {
        return agricola;
    }

    public int[] getAnimal() {
        return animal;
    }
}

class terreno {
    private int[] agricola = new int[3];
    private int[] animal = new int[3];

    public terreno(int[] agricola, int[] animal) {
        this.agricola = agricola;
        this.animal = animal;
    }

    public void setAgricola(int[] agricola) {
        this.agricola = agricola;
    }

    public void setAnimal(int[] animal) {
        this.animal = animal;
    }
} 

