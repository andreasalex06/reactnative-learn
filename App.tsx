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
// 1. Import SafeAreaProvider dan SafeAreaView
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// 2. Tipe Data untuk Project Portofolio
interface ProjectItem {
  id: string;
  title: string;
  techStack: string;
  description: string;
  imageUrl: string;
}

// 3. Data Dummy Project Portofolio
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
];

// Komponen Konten Utama Screen
function MainScreen() {
  // Render Item Card Project
  const renderProjectCard = ({ item }: { item: ProjectItem }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => console.log('Project diklik:', item.title)}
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

  // Render Header Profile
  const renderProfileHeader = () => (
    <View style={styles.profileContainer}>
      <Image
        source={{ uri: 'https://instagram.fcgk4-5.fna.fbcdn.net/v/t51.82787-19/655155215_18125208265570291_3506449532499162179_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fcgk4-5.fna.fbcdn.net&_nc_cat=107&_nc_oc=Q6cZ2gHCgPh5q0QCCoYmGbYCUWFxj5bnM-kA71iQHfi1L407ZpIbYvnfWOG3ul4yXGebo6xr70Gwo1VnWKrPy5mNFfGY&_nc_ohc=Qq2xiPbHVAEQ7kNvwEiV_e3&_nc_gid=9uQ0nACyf8h9l0qmEFgNKQ&edm=AP4sbd4BAAAA&ccb=7-5&oh=00_AQAP48id4tGAK1__io_D7AoQ2Ltk6werovo6KCYChBZESQ&oe=6A6D3D55&_nc_sid=7a9f4b' }}
        style={styles.avatar}
      />
      
      <Text style={styles.nameText}>Andre Javascript</Text>
      <Text style={styles.roleText}>Full Stack Developer</Text>
      
      <Text style={styles.bioText}>
        Membantu anda membuat aplikasi yang anda butuhkan
      </Text>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Hire Me</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
          <Text style={styles.secondaryButtonText}>Contact</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Projects</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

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

// 4. Komponen Root App menggunakan SafeAreaProvider
export default function App() {
  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}

// 5. Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  // Profile Styles
  profileContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    width: '100%',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#6200EE',
    marginBottom: 12,
  },
  nameText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  roleText: {
    fontSize: 14,
    color: '#6200EE',
    fontWeight: '600',
    marginTop: 2,
    marginBottom: 8,
  },
  bioText: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  // Action Button Styles
  actionRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#6200EE',
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#100542',
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#fafafb',
    fontWeight: '600',
    fontSize: 14,
  },

  sectionHeader: {
    width: '100%',
    alignItems: 'flex-start',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },

  // Project Card Styles
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginTop: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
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
    color: '#1A1A1A',
  },
  techStackText: {
    fontSize: 11,
    color: '#6200EE',
    fontWeight: '600',
    marginVertical: 2,
  },
  descriptionText: {
    fontSize: 12,
    color: '#777777',
  },
});