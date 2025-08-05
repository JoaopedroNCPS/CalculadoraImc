import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fdf4ff",
    padding: 20
  },
  title: {
    fontSize: 26,
    color: "#522d2d",
    fontWeight: "bold",
  },
  label: {
    fontSize: 20,
    color: "#4a6fa5",
    marginBottom: 5,
  },
  input: {
    width: "80%",
    borderColor: "#000",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  resultText: {
    fontSize: 20,
    color: "#333",
    marginTop: 10,
    textAlign: "center"
  }
});

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setImc] = useState("");

  const calcularIMC = () => {
    const pesoFloat = parseFloat(peso.replace(",", "."));
    const alturaFloat = parseFloat(altura.replace(",", "."));

    if (isNaN(pesoFloat) || isNaN(alturaFloat) || alturaFloat === 0) {
      setImc("Por favor, insira valores válidos.");
      return;
    }

    const imcCalculado = pesoFloat / (alturaFloat * alturaFloat);
    let classificacao = "";

    if (imcCalculado < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imcCalculado < 24.9) {
      classificacao = "Peso normal";
    } else if (imcCalculado < 29.9) {
      classificacao = "Sobrepeso";
    } else if (imcCalculado < 34.9) {
      classificacao = "Obesidade grau I";
    } else if (imcCalculado < 39.9) {
      classificacao = "Obesidade grau II";
    } else {
      classificacao = "Obesidade grau III";
    }

    const resultado = `Seu IMC é ${imcCalculado.toFixed(2)} e você está classificado como ${classificacao}.`;
    setImc(resultado);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de IMC</Text>

      <Text style={styles.label}>Peso:</Text>
      <TextInput
        placeholder="Digite seu peso"
        style={styles.input}
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <Text style={styles.label}>Altura:</Text>
      <TextInput
        placeholder="Digite sua altura"
        style={styles.input}
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <Button title="Calcular" onPress={calcularIMC} />

      {imc !== "" && <Text style={styles.resultText}>{imc}</Text>}
    </View>
  );
}
