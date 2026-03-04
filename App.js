import { StyleSheet, Text, View, TextInput, Image, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import icon from './assets/Instagram_icon.png';
import icon2 from './assets/meta_icon.png';


const App = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [cargando, setCargando] = useState(false);

  const handleLogin = () => {

    if (email === '' || password === '') {
      setMensaje('Por favor llena todos los campos');
      setModalVisible(true);
      return;
    }

    if (!email.includes('@')) {
      setMensaje('El email debe incluir @');
      setModalVisible(true);
      return;
    }

    if (password.length < 6) {
      setMensaje('La contraseña debe tener mínimo 6 caracteres');
      setModalVisible(true);
      return;
    }

    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      if (email === 'admin@test.com' && password === '123456') {
        setMensaje('¡Bienvenido!');
      } else {
        setMensaje('Credenciales incorrectas');
      }
      setModalVisible(true);
    }, 2000);

  }

  return (

    <View style={styles.container}>

      <View style={styles.headerContainer}>
        <Text style={styles.textTitle}> Iniciar Sesión</Text>
      </View>


      <View style={styles.iconContainer}>
        <Image source={icon} style={styles.imageIcon} />
      </View>

      <TextInput style={styles.emailContainer}
        placeholder="Ingresa tu email"
        placeholderTextColor="#8E8E8E"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput style={styles.passwordContainer}
        placeholder="Ingresa tu contraseña"
        placeholderTextColor="#8E8E8E"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.loginContainer} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.forgotContainer}>
        <Text style={styles.textForgot}> Olvidaste tu contraseña?</Text>
      </View>

      <View style={styles.cuentaContainer}>
        <TouchableOpacity>
          <Text style={styles.cuentaText}> Crear cuenta nueva </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.metaContainer}>
        <Image source={icon2} style={styles.imageMeta} />
      </View>

      {cargando && (
        <View style={styles.cargandoContainer}>
          <ActivityIndicator size="large" color="#0165DF" />
          <Text style={styles.cargandoText}>Iniciando sesión...</Text>
        </View>
      )}

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>{mensaje}</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1014',
    paddingTop: 70,
  },
  textTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'sans-serif',
  },
  iconContainer: {
    marginTop: 50,
    marginBottom: 8,
    alignContent: 'center',
    alignItems: 'center',
  },
  imageIcon: {
    width: 60,
    height: 60,
  },
  emailContainer: {
    backgroundColor: '#353535',
    width: '80%',
    height: 40,
    marginLeft: 40,
    marginTop: 60,
    borderRadius: 5,
    paddingLeft: 10,
  },
  passwordContainer: {
    backgroundColor: '#353535',
    width: '80%',
    height: 40,
    marginLeft: 40,
    marginTop: 25,
    borderRadius: 5,
    paddingLeft: 10,
  },
  loginContainer: {
    backgroundColor: '#0165DF',
    width: '80%',
    height: 40,
    marginLeft: 40,
    marginTop: 25,
    borderRadius: 8,
    paddingLeft: 10,
    alignContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: '#FFFFFF',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  forgotContainer: {
    marginLeft: 116,
    marginTop: 8,
  },
  textForgot: {
    marginTop: 10,
    color: '#FFFFFF',
    fontSize: 14,
  },
  cuentaContainer: {
    backgroundColor: '#0B1014',
    borderWidth: 1,
    borderColor: '#0165DF',
    width: '80%',
    height: 40,
    marginLeft: 40,
    marginTop: 240,
    borderRadius: 8,
    paddingLeft: 10,
    alignContent: 'center',
    alignItems: 'center',
  },
  cuentaText: {
    color: '#0165DF',
    marginTop: 8,
  },
  metaContainer: {
    marginTop: 20,
    marginBottom: 8,
    alignContent: 'center',
    alignItems: 'center',
  },
  imageMeta: {
    width: 100,
    height: 30,
  },
  cargandoContainer: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  cargandoText: {
    color: '#FFFFFF',
    marginTop: 10,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalContainer: {
    backgroundColor: '#1C1C1C',
    padding: 30,
    borderRadius: 12,
    alignItems: 'center',
    width: '75%',
  },
  modalText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButton: {
    backgroundColor: '#0165DF',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
