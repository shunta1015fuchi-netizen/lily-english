import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lilyと英会話</Text>

      <View style={styles.message}>
        <Text style={styles.messageText}>
          Hi! I’m Lily. What did you do today?
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="英語で入力してみよう"
      />

      <Pressable
        style={styles.button}
        onPress={() => alert('送信機能は次に作るよ！')}
      >
        <Text style={styles.buttonText}>送信</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  message: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  messageText: {
    fontSize: 17,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#111111',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});