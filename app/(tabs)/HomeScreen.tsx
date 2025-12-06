import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

// Define the type for the navigation prop
type RootTabParamList = {
  Home: undefined; 
  Research: undefined; 
  Testing: undefined; 
};

type HomeScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
  route: RouteProp<RootTabParamList, 'Home'>;
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Online Learning Platform</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Home Screen</Text>
        <Button title="Grades" onPress={() => navigation.navigate('Research')} />
        <Button title="Assignments" onPress={() => navigation.navigate('Testing')} />
        <Button title="Discussions" onPress={() => alert('Discussions')} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Footer Content</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#f1f1f1',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerTitle: {
    fontSize: 20,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    marginBottom: 20,
  },
  footer: {
    padding: 20,
    backgroundColor: '#f1f1f1',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
  },
});

export default HomeScreen;