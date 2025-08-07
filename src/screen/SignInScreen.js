import React from "react";
import { Image, StyleSheet, View, Keyboard, Alert } from "react-native";
import Input, {
  KeyboardTypes,
  ReturnKeyTypes,
  IconNames,
} from "../component/Input";
import SafeInputView from "../component/SafeInputView";
import { useState, useRef, useEffect } from "react";
import Button from "../component/Button";
import { signIn } from "../api/auth";
import PropTypes from "prop-types";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUserContext } from "../contexts/UserContext";

const SignInScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);
  const [disabled, setDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { setUser } = useUserContext();

  useEffect(() => {
    setDisabled(!email || !password);
  }, [email, password]);

  const onSubmit = async () => {
    if (!isLoading && !disabled) {
      try {
        setIsLoading(true);
        Keyboard.dismiss();
        const data = await signIn(email, password);
        console.log(data);
        setIsLoading(false);
        setUser(data);
      } catch (error) {
        setIsLoading(false);
        Alert.alert("로그인 실패", error.message, [
          { text: "확인", onPress: () => {} },
        ]);
      }
    }
  };

  return (
    <SafeInputView>
      <SafeAreaView style={styles.container}>
        <Image source={require("../../assets/main.png")} style={styles.image} />
        <Input
          title={"이메일"}
          placeholder={"your@email.com"}
          value={email}
          onChangeText={(email) => setEmail(email.trim())}
          keyboardType={KeyboardTypes.EMAIL}
          returnKeyType={ReturnKeyTypes.NEXT}
          iconName={IconNames.EMAIL}
          onSubmitEditing={() => passwordRef.current.focus()}
        />
        <Input
          ref={passwordRef}
          title={"비밀번호"}
          value={password}
          onChangeText={(password) => setPassword(password.trim())}
          secureTextEntry
          returnKeyType={ReturnKeyTypes.DONE}
          iconName={IconNames.PASSWORD}
          onSubmitEditing={onSubmit}
        />
        <View style={styles.buttonContainer}>
          <Button
            title={"로그인"}
            onPress={onSubmit}
            disabled={disabled}
            isLoading={isLoading}
          />
        </View>
      </SafeAreaView>
    </SafeInputView>
  );
};

SignInScreen.propTypes = {
  setUser: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
  },
  buttonContainer: {
    width: "100%",
    marginTop: 30,
    paddingHorizontal: 20,
  },
});

export default SignInScreen;
