import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar } from 'react-native';
import Header from './src/components/Header';
import BottomNavigation from './src/components/BottomNavigation';
import DashboardScreen from './src/screens/DashboardScreen';
import TrackScreen from './src/screens/TrackScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import TimerScreen from './src/screens/TimerScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import { WorkoutProvider } from './src/context/WorkoutContext';
import { COLORS } from './src/theme/colors';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderScreen = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardScreen onNavigate={(tab) => setActiveTab(tab)} />;
      case 'track':
        return <TrackScreen onNavigate={(tab) => setActiveTab(tab)} />;
      case 'history':
        return <HistoryScreen onNavigate={(tab) => setActiveTab(tab)} />;
      case 'timer':
        return <TimerScreen />;
      case 'library':
        return <LibraryScreen onNavigate={(tab) => setActiveTab(tab)} />;
      default:
        return <DashboardScreen onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <WorkoutProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <Header activeTab={activeTab} />
        <View style={styles.screenContainer}>
          {renderScreen()}
        </View>
        <BottomNavigation activeTab={activeTab} onSelectTab={(tab) => setActiveTab(tab)} />
      </SafeAreaView>
    </WorkoutProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screenContainer: {
    flex: 1,
  },
});
