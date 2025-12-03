import { StatusBar } from 'expo-status-bar';
import React, {useState, useEffect, useRef} from 'react';
import { StyleSheet, Text, TouchableOpacity, View, KeyboardAvoidingView, TextInput, Keyboard, Platform, ScrollView, Animated } from 'react-native';
import * as Font from 'expo-font';
import Tareas from './components/tareas';
import Categorias from './components/categorias';
import StyledText from './components/styledtext';
import { CategoriaItem } from './components/categorias';



export default function App() {

  const [tarea, setTarea] = useState('');
  const [tareasItems, setTareasItems] = useState([]);
  const [fontLoaded, setFontLoaded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerAnim = useRef(new Animated.Value(-270)).current;

  useEffect(() => {
    Font.loadAsync({
      'Aileron': require('./assets/fonts/Aileron-Regular.otf'),
      'Aileron-Bold': require('./assets/fonts/Aileron-Bold.otf'),
    }).then(() => setFontLoaded(true));
  }, []);

  useEffect(() => {
    Font.loadAsync({
      'Aileron': require('./assets/fonts/Aileron-Bold.otf'),
    }).then(() => setFontLoaded(true));
  }, []);




  useEffect(() => {
    Animated.timing(drawerAnim, {
      toValue: drawerOpen ? 0 : -270,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [drawerOpen]);
  const [categorias, setCategorias] = useState([
    { name: 'Escolares', color: '#55BCF6' },
    { name: 'Higiene', color: '#F6C85F' },
    { name: 'Actividades', color: '#A78BFA' },
    { name: 'Gimnasio', color: '#6EE7B7' },
  ]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categorias[0].name);

  const handleAgregarCategoria = (categoriaObj) => {
    // categoriaObj: { name, color }
    if (!categorias.find(c => c.name === categoriaObj.name)) {
      setCategorias([...categorias, categoriaObj]);
      setCategoriaSeleccionada(categoriaObj.name);
    }
  }

  const handleAddTarea = () => {
    Keyboard.dismiss();
    setDrawerOpen(false);
    if (!tarea || tarea.trim() === '') return;
    setTareasItems([...tareasItems, { text: tarea.trim(), category: categoriaSeleccionada, completed: false }]);
    setTarea('');
  }

  const toggleCompleteTarea = (index) => {
    let itemsCopy = [...tareasItems]; 
    if (!itemsCopy[index]) return; 
    itemsCopy[index].completed = !itemsCopy[index].completed; 
    setTareasItems(itemsCopy); 
  }

  const deleteTarea = (index) => {
    let itemsCopy = [...tareasItems]; 
    if (!itemsCopy[index]) return;
    itemsCopy.splice(index, 1); 
    setTareasItems(itemsCopy); 
  }

  return (
    fontLoaded ? (
    <View style={styles.container}>

    {/* Creando tareas */}

      <View style={styles.contenedorTareas}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => setDrawerOpen(!drawerOpen)} style={styles.hamburger}>
            <Text style={styles.hamburgerText}>☰</Text>
          </TouchableOpacity>
          <StyledText title="TAREAS DE HOY" bold style={styles.tituloPrincipal} />
          <View style={{width: 40}} />
        </View>

        {/* Overlay drawer */}
        {drawerOpen && (
          <TouchableOpacity style={styles.drawerOverlay} onPress={() => setDrawerOpen(false)} />
        )}

        {/* Drawer lateral */}
        {(drawerOpen || drawerAnim._value !== -270) && (
          <Animated.View style={[styles.drawer, { transform: [{ translateX: drawerAnim }] }]}>
            <StyledText title="CATEGORIAS" bold style={styles.drawerTitulo} />
            <ScrollView>
              {categorias.map(cat => (
                  <CategoriaItem
                      key={cat.name}
                      categoria={cat}
                      seleccionada={categoriaSeleccionada === cat.name}
                      onPress={() => {
                      setCategoriaSeleccionada(cat.name);
                      setDrawerOpen(false);
                       }}
                      onDelete={() => {
                    if (categorias.length > 1) {
                        setCategorias(categorias.filter(c => c.name !== cat.name));
                        if (categoriaSeleccionada === cat.name) {
                        setCategoriaSeleccionada(categorias[0].name);
                          }
                        }
                      }}
                    />  
              ))}
              <TouchableOpacity style={styles.drawerAddButton} onPress={() => setDrawerOpen(false)}>
                <Categorias onAgregar={handleAgregarCategoria} />
              </TouchableOpacity>
            </ScrollView>
          </Animated.View>
        )}

          <View style={styles.tarea}>

              {/* Listado de la categoría seleccionada */}
              <ScrollView style={styles.tareaScroll} contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
                <View style={styles.seccion}> 
                  <Text style={styles.seccionTitulo}>{categoriaSeleccionada}</Text>
                  {tareasItems.map((item, index) => {
                    if (item.category !== categoriaSeleccionada) return null; 
                    return (
                      <Tareas key={index} text={item.text} completed={item.completed} onToggle={() => toggleCompleteTarea(index)} onDelete={() => deleteTarea(index)} />
                    )
                  })}
                </View>
              </ScrollView>

          </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.escribirTarea}
      >
        <TextInput style={styles.inputTarea} placeholder={'Escribe una tarea'} value={tarea} onChangeText={text => setTarea(text)} />

        <TouchableOpacity onPress={() => handleAddTarea()}>
          <View style={styles.botonAgregar}>
            <Text style={styles.textoBotonAgregar}> + </Text>
          </View>
        </TouchableOpacity>

      </KeyboardAvoidingView>

    </View>
    ) : null
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d9d9d9',
  },
  contenedorTareas: {
    paddingTop: 80,
    paddingHorizontal: 20,
    flex: 1,
  },
  tituloPrincipal: {
    color: '#8B3A3A',
    fontSize: 26,
  },
  tarea: {
    marginTop: 15,
    flex: 1,
  },
  escribirTarea: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  inputTarea: {
    backgroundColor: '#E8E8E8',
    paddingVertical: 15,
    width: 250,
    paddingHorizontal: 15,
    borderRadius: 60,
  },
  botonAgregar: {
    width: 60,
    height: 60,
    backgroundColor: '#8B3A3A',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#C0C0C0',
    borderWidth: 1,
  },
  textoBotonAgregar: {
    paddingBottom: 2,
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  categoriasScroll: {
    maxHeight: 40,
    marginBottom: 15,
  },
  categoriaButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    marginRight: 10,
  },
  categoriaButtonSelected: {
    backgroundColor: '#8B3A3A',
  },
  categoriaButtonText: {
    color: '#333',
    fontWeight: '500',
  },
  categoriaButtonTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  seccion: {
    marginBottom: 18,
  },
  seccionTitulo: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  tareaScroll: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  hamburger: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamburgerText: {
    fontSize: 28,
    color: '#333',
  },
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 10,
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '75%',
    height: '100%',
    backgroundColor: '#4A4A4A',
    zIndex: 11,
    paddingTop: 60,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    elevation: 5,
  },
  drawerTitulo: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 4,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  drawerItemText: {
    fontSize: 16,
    fontFamily: 'Aileron',
    marginLeft: 10,
    color: '#333',
  },
  drawerItemTextSelected: {
    fontWeight: 'bold',
    color: '#a72626ff',
  },
  drawerColorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  drawerAddButton: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
});
