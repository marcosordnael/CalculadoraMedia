import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [nota3, setNota3] = useState('');
  const [media, setMedia] = useState(null);

  function calcularMedia() {
    const n1 = Number(nota1);
    const n2 = Number(nota2);
    const n3 = Number(nota3);

    const resultado = (n1 + n2 + n3) / 3;
    setMedia(resultado.toFixed(2));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CALCULADOR DE MÉDIA</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.notesContainer}>
        <TextInput
          style={styles.noteInput}
          placeholder="Nota 1"
          keyboardType="numeric"
          value={nota1}
          onChangeText={setNota1}
        />

        <TextInput
          style={styles.noteInput}
          placeholder="Nota 2"
          keyboardType="numeric"
          value={nota2}
          onChangeText={setNota2}
        />

        <TextInput
          style={styles.noteInput}
          placeholder="Nota 3"
          keyboardType="numeric"
          value={nota3}
          onChangeText={setNota3}
        />
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.calculateButton} onPress={calcularMedia}>
          <Text style={styles.buttonText}>CALCULAR MÉDIA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton}>
          <Text style={styles.buttonText}>REINICIAR</Text>
        </TouchableOpacity>
      </View>

      {media !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>Aluno: {nome}</Text>
          <Text style={styles.resultText}>Email: {email}</Text>
          <Text style={styles.resultText}>Notas: {nota1}, {nota2}, {nota3}</Text>
          <Text style={styles.resultText}>Média: {media}</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  notesContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  noteInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
    paddingHorizontal: 8,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  calculateButton: {
    flex: 1,
    height: 48,
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  resetButton: {
    flex: 1,
    height: 48,
    backgroundColor: '#B00000',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  resultContainer: {
    marginTop: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  resultText: {
    fontSize: 16,
    marginBottom: 4,
  },
});