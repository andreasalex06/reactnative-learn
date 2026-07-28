import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackParamList, ProjectItem } from '../types/navigation';

// Dummy Data Projects
const PROJECTS_DATA: ProjectItem[] = [
  {
    id: '1',
    title: 'Mobile Banking App',
    techStack: 'React Native • TypeScript • Redux',
    description: 'Aplikasi keuangan modern dengan fitur transfer, QRIS, dan analitik pengeluaran harian.',
    imageUrl: 'https://i.pinimg.com/vwebp/736x/a4/8a/eb/a48aebe48f7089634560c657ed8c79ef.webp',
  },
  {
    id: '2',
    title: 'E-Commerce Dashboard',
    techStack: 'React.js • Express.js • Node.js',
    description: 'Dashboard admin untuk mengelola stok barang, transaksi pelanggan, dan laporan penjualan.',
    imageUrl: 'https://i.pinimg.com/1200x/d9/8e/91/d98e912482b25befe9c7848e712c709b.jpg',
  },
  {
    id: '3',
    title: 'Food Delivery UI Kit',
    techStack: 'React Native • Expo • Flexbox',
    description: 'Slicing tampilan aplikasi pemesanan makanan dengan animasi dan tema dark mode.',
    imageUrl: 'https://i.pinimg.com/vwebp/1200x/91/2d/d8/912dd806781c60ea9e7ca2020ecff477.webp',
  },
  {
    id: '4',
    title: 'Crypto Wallet App',
    techStack: 'React Native • Web3 • Node.js',
    description: 'Aplikasi dompet kripto interaktif dengan grafik harga real-time.',
    imageUrl: 'https://i.pinimg.com/vwebp/736x/a4/8a/eb/a48aebe48f7089634560c657ed8c79ef.webp',
  },
];

type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'HomeScreen'>;

export function MainScreen({ navigation }: HomeScreenProps) {

  // Render Item Card Project
  const renderProjectCard = ({ item }: { item: ProjectItem }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('DetailScreen', { item })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.projectTitle}>{item.title}</Text>
        <Text style={styles.techStackText}>{item.techStack}</Text>
        <Text style={styles.descriptionText} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // Render Header Profile Bergaya KARTU ATM
  const renderProfileHeader = () => (
    <View style={styles.profileContainer}>
      
      {/* 💳 ATM CARD LAYOUT */}
      <View style={styles.atmCard}>
        
        {/* Top Card Row (Logo & Contactless) */}
        <View style={styles.cardTopRow}>
          <Text style={styles.bankName}>DEV PASSPORT</Text>
          <Ionicons name="wifi-outline" size={22} color="#A5B4FC" style={{ transform: [{ rotate: '90deg' }] }} />
        </View>

        {/* Middle Card Row (EMV Chip & Photo Avatar) */}
        <View style={styles.cardMiddleRow}>
          {/* Chip Emas Simulasi */}
          <View style={styles.emvChip}>
            <View style={styles.chipLine} />
          </View>

          {/* Foto Avatar Pengguna */}
          <Image
            source={{ uri: 'https://instagram.fcgk4-5.fna.fbcdn.net/v/t51.82787-19/655155215_18125208265570291_3506449532499162179_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fcgk4-5.fna.fbcdn.net&_nc_cat=107&_nc_oc=Q6cZ2gHCgPh5q0QCCoYmGbYCUWFxj5bnM-kA71iQHfi1L407ZpIbYvnfWOG3ul4yXGebo6xr70Gwo1VnWKrPy5mNFfGY&_nc_ohc=Qq2xiPbHVAEQ7kNvwEiV_e3&_nc_gid=9uQ0nACyf8h9l0qmEFgNKQ&edm=AP4sbd4BAAAA&ccb=7-5&oh=00_AQAP48id4tGAK1__io_D7AoQ2Ltk6werovo6KCYChBZESQ&oe=6A6D3D55&_nc_sid=7a9f4b' }}
            style={styles.cardAvatar}
          />
        </View>

        {/* Card Number / Bio Slogan */}
        <Text style={styles.cardNumber}>089 9999 9367</Text>

        {/* Bottom Card Row (Card Holder & Role) */}
        <View style={styles.cardBottomRow}>
          <View>
            <Text style={styles.cardLabel}>CARD HOLDER</Text>
            <Text style={styles.cardHolderName}>ANDRE JAVASCRIPT</Text>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.cardLabel}>ROLE / STACK</Text>
            <Text style={styles.cardRole}>FULL STACK DEV</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Ionicons name="briefcase-outline" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
          <Text style={styles.primaryButtonText}>Hire Me</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
          <Ionicons name="chatbubble-ellipses-outline" size={16} color="#4F46E5" style={{ marginRight: 6 }} />
          <Text style={styles.secondaryButtonText}>Contact</Text>
        </TouchableOpacity>
      </View>

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Projects</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" translucent={false} />

      <FlatList
        data={PROJECTS_DATA}
        renderItem={renderProjectCard}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderProfileHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// 🎨 ATM CARD STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  profileContainer: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
    width: '100%',
  },

  // 💳 ATM CARD STYLE
  atmCard: {
    width: '100%',
    height: 210,
    backgroundColor: '#1E1B4B', // Midnight Deep Indigo
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
    marginBottom: 20,
    // Premium Shadow Effect
    elevation: 8,
    shadowColor: '#4338CA',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: '#3730A3',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankName: {
    color: '#E0E7FF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  cardMiddleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  emvChip: {
    width: 42,
    height: 32,
    backgroundColor: '#FACE15', // Gold Metallic Accent
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#EAB308',
  },
  chipLine: {
    height: 1,
    backgroundColor: '#CA8A04',
    width: '100%',
  },
  cardAvatar: {
    width: 68,
    height: 68,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#818CF8',
  },
  cardNumber: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 3,
    fontFamily: 'Platform', // Monospace feel
    marginVertical: 4,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardLabel: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 2,
  },
  cardHolderName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardRole: {
    color: '#818CF8',
    fontSize: 12,
    fontWeight: '700',
  },

  // Buttons
  actionRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    marginBottom: 20,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#EEF2FF',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E7FF',
  },
  secondaryButtonText: {
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 14,
  },

  sectionHeader: {
    width: '100%',
    alignItems: 'flex-start',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },

  // Project Cards
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginTop: 12,
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  projectTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  techStackText: {
    fontSize: 11,
    color: '#4F46E5',
    fontWeight: '600',
    marginVertical: 2,
  },
  descriptionText: {
    fontSize: 12,
    color: '#64748B',
  },
});