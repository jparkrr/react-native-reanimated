import type { ParamListBase } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import { Button, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

const Stack = createNativeStackNavigator();

function Screen1({ navigation }: NativeStackScreenProps<ParamListBase>) {
  const rootNavigation = navigation.getParent();
  return (
    <View style={styles.flexOne}>
      <Animated.View style={styles.redBox} sharedTransitionTag="tag1" />
      <Button
        title="Inner Stack: Go to Screen2"
        onPress={() => navigation.navigate('Screen2')}
      />
      <Button
        title="Inner Stack: Go to Screen3"
        onPress={() => navigation.navigate('Screen3')}
      />
      <Button
        title="Root Stack: Go to RootScreen"
        onPress={() => rootNavigation?.navigate('RootScreen')}
      />
    </View>
  );
}

function Screen2({ navigation }: NativeStackScreenProps<ParamListBase>) {
  return (
    <View style={styles.container}>
      <Animated.View style={styles.greenBox} sharedTransitionTag="tag1" />
      <Button
        title="Inner Stack: Pop to Screen1"
        onPress={() => navigation.popTo('Screen1')}
      />
      <Button
        title="Inner Stack: Go to Screen3"
        onPress={() => navigation.navigate('Screen3')}
      />
    </View>
  );
}

function Screen3({ navigation }: NativeStackScreenProps<ParamListBase>) {
  return (
    <View style={styles.flexOne}>
      <Animated.View style={styles.blueBox} sharedTransitionTag="tag1" />
      <Button
        title="Inner Stack: Pop to Screen1"
        onPress={() => navigation.popTo('Screen1')}
      />
      <Button
        title="Inner Stack: Pop to Screen2"
        onPress={() => navigation.popTo('Screen2')}
      />
    </View>
  );
}

function NestedStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Screen1"
        component={Screen1}
        options={{ headerShown: true, title: 'Inner Stack: Screen1' }}
      />
      <Stack.Screen
        name="Screen2"
        component={Screen2}
        options={{ headerShown: true, title: 'Inner Stack: Screen2' }}
      />
      <Stack.Screen
        name="Screen3"
        component={Screen3}
        options={{ headerShown: true, title: 'Inner Stack: Screen3' }}
      />
    </Stack.Navigator>
  );
}

function RootScreen({ navigation }: NativeStackScreenProps<ParamListBase>) {
  return (
    <View style={styles.container}>
      <Animated.View style={styles.redBox} sharedTransitionTag="tag1" />
      <Button title="Root Stack: Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function NestedStacksExample() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="NestedStack"
        component={NestedStack}
        options={{ headerShown: true, title: 'Root Stack: NestedStack' }}
      />
      <Stack.Screen
        name="RootScreen"
        component={RootScreen}
        options={{ headerShown: true, title: 'Root Stack: RootScreen' }}
      />
    </Stack.Navigator>
  );
}
const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  container: {
    flex: 1,
    marginTop: 50,
  },
  redBox: {
    width: 150,
    height: 150,
    backgroundColor: 'red',
    borderWidth: 5,
  },
  greenBox: {
    width: 100,
    height: 100,
    backgroundColor: 'green',
    borderWidth: 5,
  },
  blueBox: {
    width: 100,
    height: 100,
    backgroundColor: 'blue',
  },
});
