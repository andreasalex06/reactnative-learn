import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackParamList } from '../types/navigation';

type DetailScreenProps = NativeStackScreenProps<HomeStackParamList, 'DetailScreen'>;

export function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { item } = route.params;

  // Memecah string techStack menjadi array agar bisa dirender sebagai Chips
  const techList = item.techStack.split('•').map((tech) => tech.trim());

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent={false} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner Section (Tanpa Floating Back Button karena sudah pakai Native Header) */}
        <View style={styles.bannerContainer}>
          <Image source={{ uri: item.imageUrl }} style={styles.bannerImage} />
          {/* Overlay Gradient Soft Layer */}
          <View style={styles.imageOverlay} />
        </View>

        {/* Content Body */}
        <View style={styles.contentContainer}>
          {/* Tech Stack Chips */}
          <View style={styles.chipsRow}>
            {techList.map((tech, index) => (
              <View key={index} style={styles.chip}>
                <Text style={styles.chipText}>{tech}</Text>
              </View>
            ))}
          </View>

          {/* Title */}
          <Text style={styles.titleText}>{item.title}</Text>

          {/* Key Metrics / Quick Info Cards */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Ionicons name="code-slash-outline" size={18} color="#6366F1" />
              <Text style={styles.metricLabel}>Role</Text>
              <Text style={styles.metricValue}>Full Stack</Text>
            </View>

            <View style={styles.metricCard}>
              <Ionicons name="checkmark-circle-outline" size={18} color="#10B981" />
              <Text style={styles.metricLabel}>Status</Text>
              <Text style={styles.metricValue}>Completed</Text>
            </View>

            <View style={styles.metricCard}>
              <Ionicons name="layers-outline" size={18} color="#F59E0B" />
              <Text style={styles.metricLabel}>Category</Text>
              <Text style={styles.metricValue}>Mobile</Text>
            </View>
          </View>

          {/* Section Overview */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.descriptionText}>{item.description}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer / Action Area */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={18} color="#FFFFFF" style={styles.buttonIcon} />
          <Text style={styles.primaryButtonText}>Back to Projects</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// MODERN UI STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  // Banner
  bannerContainer: {
    position: 'relative',
    width: '100%',
    height: 240,
    backgroundColor: '#1E293B',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 23, 42, 0.15)',
  },
  // Content Body
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E7FF',
  },
  chipText: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '600',
  },
  titleText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  // Metrics Grid
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  metricLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  // Overview
  sectionContainer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
  },
  // Footer
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});