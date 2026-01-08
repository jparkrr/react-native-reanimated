import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NavigationProp } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

function getStyle(index: number) {
  switch (index) {
    case 0:
      return styles.box1;
    case 1:
      return styles.box2;
    default:
      return styles.box3;
  }
}

type ScreenProps = {
  [key: string]: {
    id?: number;
    showButtons?: boolean;
    showRootButton?: boolean;
  };
};
function Screen({ navigation, route }: NativeStackScreenProps<ScreenProps>) {
  const id = route.params?.id ?? 0;
  const showButtons = !!route.params?.showButtons;
  const showRootButton = !!route.params?.showRootButton;
  const rootNavigation = navigation.getParent<
    NavigationProp<RootStackParamList>
  >('RootStack');
  const sharedTag = `shared-${id}`;
  return (
    <View style={styles.container}>
      <Text>Current id: {id}</Text>
      {showRootButton && (
        <Button
          title="Open Root Stack Screen (shared element)"
          onPress={() => rootNavigation?.navigate('OuterShared', { id })}
        />
      )}
      {showButtons && id < 2 && (
        <Button
          title={`Go to Stack Details ${id + 1}`}
          onPress={() => navigation.push('Details', { id: id + 1 })}
        />
      )}
      {showButtons && id > 0 && (
        <Button
          onPress={() => navigation.push('Details', { id: id - 1 })}
          title={`Go to Stack Details ${id - 1}`}
        />
      )}
      <Animated.View style={getStyle(id)} sharedTransitionTag={sharedTag} />
    </View>
  );
}

function createStack() {
  const Stack = createNativeStackNavigator();
  return () => (
    <Stack.Navigator>
      <Stack.Screen
        name="Details"
        initialParams={{ showButtons: true }}
        component={Screen as React.ComponentType}
      />
    </Stack.Navigator>
  );
}

const Tab = createBottomTabNavigator();
const StackA = createStack();
const StackB = createStack();

type RootStackParamList = {
  Tabs: undefined;
  OuterShared: { id: number };
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

function TabScreens() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="A"
        initialParams={{ id: 0, showRootButton: true }}
        component={Screen as React.ComponentType}
      />
      <Tab.Screen
        name="B"
        initialParams={{ id: 1, showRootButton: true }}
        component={Screen as React.ComponentType}
      />
      <Tab.Screen name="C" component={StackA} />
      <Tab.Screen name="D" component={StackB} />
    </Tab.Navigator>
  );
}

function OuterSharedScreen({
  route,
}: NativeStackScreenProps<RootStackParamList, 'OuterShared'>) {
  const { id } = route.params;
  const sharedTag = `shared-${id}`;
  return (
    <View style={styles.container}>
      <Text>Root stack screen id: {id}</Text>
      <Animated.View style={getStyle(id)} sharedTransitionTag={sharedTag} />
    </View>
  );
}

function TabNavigatorExample() {
  return (
    <RootStack.Navigator id="RootStack">
      <RootStack.Screen
        name="Tabs"
        component={TabScreens}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name="OuterShared"
        component={OuterSharedScreen}
        options={{ title: 'Root Stack: Shared Element' }}
      />
    </RootStack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
  },
  box1: {
    width: 100,
    height: 100,
    backgroundColor: 'green',
  },
  box2: {
    width: 200,
    height: 100,
    backgroundColor: 'blue',
  },
  box3: {
    width: 150,
    height: 250,
    backgroundColor: 'red',
    marginLeft: 50,
  },
});

export default TabNavigatorExample;
