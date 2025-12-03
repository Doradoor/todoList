import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, Animated, PanResponder } from 'react-native';

const Categorias = (props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [nombreCategoria, setNombreCategoria] = useState('');
  const [selectedColor, setSelectedColor] = useState('#55BCF6');

  const colorOptions = ['#55BCF6', '#FF7A7A', '#F6C85F', '#6EE7B7', '#A78BFA', '#F59E0B'];

  const handleAgregarCategoria = () => {
    if (!nombreCategoria || nombreCategoria.trim() === '') return;
    const nueva = { name: nombreCategoria.trim(), color: selectedColor };
    props.onAgregar(nueva);
    setNombreCategoria('');
    setSelectedColor('#55BCF6');
    setModalVisible(false);
  };

  return (
    <View style={styles.contenedor}>
      <TouchableOpacity style={styles.botonAgregarCategoria} onPress={() => setModalVisible(true)}>
        <Text style={styles.textoBoton}>+ Categoría</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="slide"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Nueva Categoría</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre de la categoría"
              value={nombreCategoria}
              onChangeText={setNombreCategoria}
            />

            <Text style={styles.subTitulo}>Elige un color</Text>
            <View style={styles.colorRow}>
              {colorOptions.map(c => (
                <TouchableOpacity key={c} style={[styles.colorOption, { backgroundColor: c }, selectedColor === c && styles.colorSelected]} onPress={() => setSelectedColor(c)} />
              ))}
            </View>

            <View style={styles.botonesFila}>
              <TouchableOpacity style={styles.botonCancelar} onPress={() => setModalVisible(false)}>
                <Text style={styles.textoBotonModal}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.botonConfirmar} onPress={handleAgregarCategoria}>
                <Text style={styles.textoBotonModal}>Agregar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Nuevo componente para items de categoría con swipe
export const CategoriaItem = ({ categoria, seleccionada, onPress, onDelete }) => {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > 10;
      },
      onPanResponderMove: (evt, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx < -80) {
          Animated.timing(translateX, {
            toValue: -70,
            duration: 200,
            useNativeDriver: true,
          }).start();
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const handleDelete = () => {
    Animated.timing(translateX, {
      toValue: -400,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onDelete();
    });
  };

  return (
    <View style={styles.categoriaItemContainer}>
      <View style={styles.deleteBackground}>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteText}>✕</Text>
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[
          styles.categoriaCard,
          {
            borderLeftColor: categoria.color,
            borderLeftWidth: seleccionada ? 4 : 0,
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity style={styles.categoriaCardContent} onPress={onPress}>
          <View style={[styles.colorDot, { backgroundColor: categoria.color }]} />
          <Text style={[styles.categoriaText, seleccionada && styles.categoriaTextSelected]}>
            {categoria.name}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    marginVertical: 10,
  },
  botonAgregarCategoria: {
    backgroundColor: '#D97D5E',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    elevation: 5,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  subTitulo: {
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  colorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  colorOption: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorSelected: {
    borderColor: '#fff',
    transform: [{ scale: 1.05 }],
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 14,
  },
  botonesFila: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  botonCancelar: {
    backgroundColor: '#E8E8E8',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  botonConfirmar: {
    backgroundColor: '#D97D5E',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textoBotonModal: {
    color: '#4A4A4A',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // Estilos para CategoriaItem
  categoriaItemContainer: {
    position: 'relative',
    height: 48,
    marginBottom: 4,
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 70,
    backgroundColor: '#D32F2F',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  categoriaCard: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    backgroundColor: '#ffe8e8ff',
    borderRadius: 8,
  },
  categoriaCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    height: '100%',
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  categoriaText: {
    fontSize: 16,
    fontFamily: 'Aileron',
    marginLeft: 10,
    color: '#333',
  },
  categoriaTextSelected: {
    fontWeight: 'bold',
    color: '#a72626ff',
  },
});

export default Categorias;