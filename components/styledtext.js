import React from 'react';
import { Text, StyleSheet } from 'react-native';

const StyledText = ({title, style, bold}) => {
  return (
    <Text style={[styles.text, bold && styles.textBold, style]}>{title}</Text>
  )
}

const styles = StyleSheet.create({
  text: {
    fontFamily: 'Aileron',
  },
  textBold: {
    fontFamily: 'Aileron-Bold',
  },
});

export default StyledText;
