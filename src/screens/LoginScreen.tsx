import { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { api } from "../config/api";
import { AuthContext } from "../../App";

export function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signIn } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("error", "email and password is required");
      return;
    }

    try {
      const response = await api.post('/auth/login', {
        email: email,
        password: password,
      });

      const token = response.data.token;

      // mengecek token
      await signIn(token);

      console.log(`Token: ${token}`);
    } catch (error: any) {
      const erroMessage = error.response?.data?.message || 'something is wrong';
      Alert.alert('Login failed', erroMessage);
    }
  };

  return (
    <View className="flex-1 justify-center px-4 bg-white">
      <Text className="text-3xl font-bold mb-8 text-center text-indigo-600">Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        className="border border-gray-300 rounded-xl p-4 mb-4"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        className="border border-gray-300 rounded-xl p-4 mb-4"
        secureTextEntry
      />

      <TouchableOpacity
        onPress={handleLogin}
        className="bg-indigo-600 p-4 rounded-xl items-center"
      >
        <Text className="text-white font-bold text-lg">Masuk</Text>
      </TouchableOpacity>
    </View>
  );
}