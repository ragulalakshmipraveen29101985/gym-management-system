import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../../constants/colors';

export default function CustomerDashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Welcome!</Text>
        <Text style={styles.headerSubtitle}>Track your gym journey</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Subscription Status</Text>
        <Text style={styles.cardStatus}>No active subscription</Text>
        <Text style={styles.cardSubtext}>Contact owner for subscription</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Attendance</Text>
        <Text style={styles.cardSubtext}>Not checked in yet</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Assigned Trainer</Text>
        <Text style={styles.cardSubtext}>No trainer assigned</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.secondary,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 10,
  },
  cardStatus: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.danger,
    marginBottom: 5,
  },
  cardSubtext: {
    fontSize: 14,
    color: COLORS.text.secondary,
  },
});
