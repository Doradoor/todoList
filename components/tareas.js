import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, PanResponder } from 'react-native';

const Tareas = (props) => {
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
                if (gestureState.dx < -100) {
                    Animated.timing(translateX, {
                        toValue: -80,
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
            props.onDelete();
        });
    };

    return (
        <View style={styles.tareaContainer}>
            <View style={styles.deleteButtonContainer}>
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Text style={styles.deleteText}>x</Text>
                </TouchableOpacity>
            </View>
            
            <Animated.View
                style={[
                    styles.tareasCreadas,
                    {
                        transform: [{ translateX }],
                    },
                ]}
                {...panResponder.panHandlers}
            >
                <View style={styles.cuadroTarea}>
                    <TouchableOpacity 
                        style={[styles.botonTarea, props.completed && styles.botonTareaCompleted]} 
                        onPress={props.onToggle}
                    >
                        {props.completed ? <Text style={styles.check}>✓</Text> : null}
                    </TouchableOpacity>
                    
                    <Text style={[styles.textoTarea, props.completed && styles.textoCompletado]}>
                        {props.text}
                    </Text>
                </View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    tareaContainer: {
        marginBottom: 20,
        position: 'relative',
        height: 60,
    },
    deleteButtonContainer: {
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: 80,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D32F2F',
        borderRadius: 10,
    },
    tareasCreadas: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100%',
    },
    cuadroTarea: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        flex: 1,
    },
    botonTarea: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#8B3A3A',
        marginRight: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textoTarea: {
        maxWidth: '80%',
        fontSize: 16,
        color: '#333',
    },
    textoCompletado: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    botonTareaCompleted: {
        backgroundColor: '#8B3A3A',
    },
    check: {
        color: '#fff',
        fontWeight: 'bold',
    },
    deleteButton: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteText: {
        fontSize: 24,
    },
    circuloTarea: {
        width: 12,
        height: 12,
        borderRadius: 6,
        borderColor: '#8B3A3A',
        borderWidth: 2,
        borderRadius: 5,
    },
});

export default Tareas;