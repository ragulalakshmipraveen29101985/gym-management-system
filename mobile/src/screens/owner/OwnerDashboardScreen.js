import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Platform,
  Alert
} from 'react-native';
import { COLORS } from '../../constants/colors';

export default function OwnerDashboardScreen({ navigation }) {
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    phone: '',
    email: '',
    role: 'CUSTOMER'
  });

  // Mock data - replace with API calls
  const activeMemberships = 24;
  const totalMembers = 35;
  const activeTrainers = 5;

  const recentLogins = [
    { id: 1, name: 'John Customer', time: '10 minutes ago', role: 'Member' },
    { id: 2, name: 'Sarah Trainer', time: '25 minutes ago', role: 'Trainer' },
    { id: 3, name: 'Mike Smith', time: '1 hour ago', role: 'Member' },
    { id: 4, name: 'Emma Wilson', time: '2 hours ago', role: 'Member' },
  ];

  const handleRegister = () => {
    const showAlert = (title, message) => {
      if (Platform.OS === 'web') {
        window.alert(`${title}: ${message}`);
      } else {
        Alert.alert(title, message);
      }
    };

    if (!formData.name || !formData.username || !formData.password) {
      showAlert('Error', 'Please fill all required fields');
      return;
    }

    // TODO: Call API to register user
    showAlert('Success', `User ${formData.name} registered successfully!`);
    setShowRegistrationModal(false);
    setFormData({ name: '', username: '', password: '', phone: '', email: '', role: 'CUSTOMER' });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏋️ Gym Dashboard</Text>
        <Text style={styles.headerSubtitle}>Owner Panel</Text>
      </View>

      {/* Main Stats Card - Active Memberships */}
      <View style={styles.mainStatCard}>
        <Text style={styles.mainStatLabel}>Total Active Memberships</Text>
        <Text style={styles.mainStatValue}>{activeMemberships}</Text>
        <View style={styles.mainStatFooter}>
          <Text style={styles.mainStatSubtext}>Out of {totalMembers} total members</Text>
        </View>
      </View>

      {/* Secondary Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.smallStatCard, { backgroundColor: '#FF3366' }]}>
          <Text style={styles.smallStatValue}>{totalMembers}</Text>
          <Text style={styles.smallStatLabel}>Total Members</Text>
        </View>
        <View style={[styles.smallStatCard, { backgroundColor: '#4A5FD9' }]}>
          <Text style={styles.smallStatValue}>{activeTrainers}</Text>
          <Text style={styles.smallStatLabel}>Active Trainers</Text>
        </View>
      </View>

      {/* User Registration Button */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => setShowRegistrationModal(true)}
        >
          <Text style={styles.registerButtonIcon}>👤</Text>
          <View>
            <Text style={styles.registerButtonTitle}>Register New User</Text>
            <Text style={styles.registerButtonSubtitle}>Add Member or Trainer</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Login Notifications */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Logins</Text>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </View>

        {recentLogins.map((login) => (
          <View key={login.id} style={styles.loginCard}>
            <View style={styles.loginAvatar}>
              <Text style={styles.loginAvatarText}>{login.name.charAt(0)}</Text>
            </View>
            <View style={styles.loginInfo}>
              <Text style={styles.loginName}>{login.name}</Text>
              <Text style={styles.loginTime}>
                <Text style={styles.loginRole}>{login.role}</Text> • {login.time}
              </Text>
            </View>
            <View style={styles.loginStatus}>
              <View style={styles.onlineDot} />
            </View>
          </View>
        ))}
      </View>

      {/* Registration Modal */}
      <Modal
        visible={showRegistrationModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowRegistrationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              <Text style={styles.modalTitle}>Register New User</Text>

              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter full name"
                value={formData.name}
                onChangeText={(text) => setFormData({...formData, name: text})}
              />

              <Text style={styles.label}>Username *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter username"
                value={formData.username}
                onChangeText={(text) => setFormData({...formData, username: text})}
                autoCapitalize="none"
              />

              <Text style={styles.label}>Password *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter password"
                value={formData.password}
                onChangeText={(text) => setFormData({...formData, password: text})}
                secureTextEntry
              />

              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter phone number"
                value={formData.phone}
                onChangeText={(text) => setFormData({...formData, phone: text})}
                keyboardType="phone-pad"
              />

              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter email"
                value={formData.email}
                onChangeText={(text) => setFormData({...formData, email: text})}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.label}>Role *</Text>
              <View style={styles.roleButtons}>
                <TouchableOpacity
                  style={[styles.roleButton, formData.role === 'CUSTOMER' && styles.roleButtonActive]}
                  onPress={() => setFormData({...formData, role: 'CUSTOMER'})}
                >
                  <Text style={[styles.roleButtonText, formData.role === 'CUSTOMER' && styles.roleButtonTextActive]}>
                    Member
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.roleButton, formData.role === 'TRAINER' && styles.roleButtonActive]}
                  onPress={() => setFormData({...formData, role: 'TRAINER'})}
                >
                  <Text style={[styles.roleButtonText, formData.role === 'TRAINER' && styles.roleButtonTextActive]}>
                    Trainer
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowRegistrationModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleRegister}
                >
                  <Text style={styles.submitButtonText}>Register User</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#4A5FD9',
    padding: 25,
    paddingTop: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  mainStatCard: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: -30,
    padding: 25,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  mainStatLabel: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  mainStatValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#4A5FD9',
  },
  mainStatFooter: {
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  mainStatSubtext: {
    fontSize: 14,
    color: COLORS.text.secondary,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 15,
    marginBottom: 20,
  },
  smallStatCard: {
    flex: 1,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  smallStatValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  smallStatLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 5,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF3366',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginRight: 5,
  },
  liveText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  registerButton: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  registerButtonIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  registerButtonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  registerButtonSubtitle: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  loginCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  loginAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#4A5FD9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  loginAvatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginInfo: {
    flex: 1,
  },
  loginName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  loginTime: {
    fontSize: 13,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  loginRole: {
    color: '#4A5FD9',
    fontWeight: '600',
  },
  loginStatus: {
    marginLeft: 10,
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#27AE60',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    width: '100%',
    maxWidth: 500,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.text.primary,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F5F7FA',
    padding: 15,
    borderRadius: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  roleButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  roleButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  roleButtonActive: {
    borderColor: '#FF3366',
    backgroundColor: '#FF3366',
  },
  roleButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text.secondary,
  },
  roleButtonTextActive: {
    color: '#fff',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 25,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.secondary,
  },
  submitButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FF3366',
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
