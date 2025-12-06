import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Define the type for the navigation prop
type RootTabParamList = {
  Home: undefined; 
  Research: undefined; 
  Testing: undefined; 
};

type TestingScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Testing'>;

type Props = {
  navigation: TestingScreenNavigationProp;
  route: RouteProp<RootTabParamList, 'Testing'>;
};

const TestingScreen: React.FC<Props> = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assignments Screen</Text>
      <Text>Content related to assignments will go here.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
  },
});

export default TestingScreen;