import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CALCULADOR DE MÉDIA</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
      />

      <View style={styles.notesContainer}>
        <TextInput
          style={styles.noteInput}
          placeholder="Nota 1"
          keyboardType="numeric"
        />

        <TextInput
          style={styles.noteInput}
          placeholder="Nota 2"
          keyboardType="numeric"
        />

        <TextInput
          style={styles.noteInput}
          placeholder="Nota 3"
          keyboardType="numeric"
        />
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.calculateButton}>
          <Text style={styles.buttonText}>CALCULAR MÉDIA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton}>
          <Text style={styles.buttonText}>REINICIAR</Text>
        </TouchableOpacity>
      </View>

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
});