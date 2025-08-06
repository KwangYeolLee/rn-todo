import React from 'react';
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
  } from 'react-native';
  import PropTypes from 'prop-types';
  
  const SafeInputView = ({ children }) => {
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.select({ ios: 'padding', android: 'padding' })}
      >
        <Pressable style={{ flex: 1 }} onPress={() => {if (Platform.OS !== 'web') Keyboard.dismiss()}}>
          {children}
        </Pressable>
      </KeyboardAvoidingView>
    );
  };
  
  SafeInputView.propTypes = {
    children: PropTypes.node,
  };
  
  export default SafeInputView;
  