import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import ACTI from './ActivityIndicator';
import Btn from './Button';
import FlatLs from './FlatList';
import DisplayImage from './Image';
import Switch from './Switch';
import SectionListCompo from './SectionList';
import WithoutFeedback from './TouchableWithoutFeedback';
import Highlight from './TouchableHighlight';
import Opacity from './TouchableOpacity';
import ViewCompo from './View';
import VirtualListCompo from './VirtualizedList';


export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>ActivityIndicator Component</Text>
        <ACTI />

          <Text style={styles.title}>Button Component</Text>
        <Btn />

        <Text style={styles.title}>FlatList Component</Text>
        <FlatLs />

        
        <Text style={styles.title}>Image Component</Text>
        <DisplayImage />

        <Text style={styles.title}>SectionList Component</Text>
        <SectionListCompo />

        <Text style={styles.title}>Switch Component</Text>
        <Switch />

        <Text style={styles.title}>TouchableHighlight Component</Text>
        <Highlight />

        <Text style={styles.title}>TouchableOpacity Component</Text>
        <Opacity />

        <Text style={styles.title}>TouchableWithoutFeedback Component</Text>
        <WithoutFeedback />

          <Text style={styles.title}>View Component</Text>
        <ViewCompo />

        <Text style={styles.title}>VirtualizedList Component</Text>
        <VirtualListCompo />


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
