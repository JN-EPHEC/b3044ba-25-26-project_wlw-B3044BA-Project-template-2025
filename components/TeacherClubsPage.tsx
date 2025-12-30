import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import TeacherBottomNav from '@/components/TeacherBottomNav';
import { TeacherStackParamList } from '@/navigation/types';
import { router } from 'expo-router';

const palette = {
  primary: '#E39A5C',
  primaryDark: '#D48242',
  accent: '#2F9C8D',
  text: '#1F2937',
  gray: '#6B7280',
  border: '#E6E2DD',
  surface: '#FFFFFF',
  background: '#F7F4F0',
  success: '#16A34A',
  warning: '#F59E0B',
};

const clubs = [
  {
    id: 1,
    name: 'Club Vincennes',
    role: 'Collectifs & agility',
    status: 'Actif',
    nextSlot: 'Jeu 14:00',
    payout: '420 EUR',
  },
  {
    id: 2,
    name: 'Caniparc Ouest',
    role: 'Coaching individuel',
    status: 'Actif',
    nextSlot: 'Sam 10:00',
    payout: '285 EUR',
  },
  {
    id: 3,
    name: 'Petits Loups',
    role: 'Evaluation chiot',
    status: 'En attente',
    nextSlot: 'A planifier',
    payout: 'Proposition',
  },
];

const invites = [
  { id: 1, club: 'Dog Run Nation', detail: '2 cours collectifs par semaine', city: 'Montreuil' },
];

export default function TeacherClubsPage() {
  const navigation = useNavigation<NativeStackNavigationProp<TeacherStackParamList>>();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[palette.primary, palette.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.header}>
            <View style={styles.headerRow}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => navigation.navigate('teacher-home')}
              >
                <Ionicons name="arrow-back" size={18} color={palette.surface} />
              </TouchableOpacity>
              <View>
                <Text style={styles.title}>Clubs</Text>
                <Text style={styles.subtitle}>Vos partenaires et invitations</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => navigation.navigate('teacher-community')}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={18} color={palette.surface} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.inviteCard}>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <MaterialCommunityIcons name="handshake-outline" size={22} color={palette.accent} />
            <View style={{ flex: 1 }}>
              <Text style={styles.inviteTitle}>Nouvelles invitations</Text>
              <Text style={styles.inviteMeta}>1 club souhaite collaborer</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.primaryBtn, { marginTop: 10 }]}
            onPress={() => router.push('/teacher-community' as any)}
          >
            <Text style={styles.primaryBtnText}>Repondre</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listBlock}>
          {invites.map((inv) => (
            <View key={inv.id} style={styles.card}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.cardTitle}>{inv.club}</Text>
                <Text style={styles.cardMeta}>{inv.city}</Text>
                <Text style={styles.cardMeta}>{inv.detail}</Text>
              </View>
              <TouchableOpacity
                style={[styles.primaryBtn, styles.primaryBtnCompact]}
                onPress={() => navigation.navigate('teacher-clubs')}
              >
                <Text style={styles.primaryBtnText}>Voir</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Partenariats actifs</Text>
          <TouchableOpacity onPress={() => navigation.navigate('teacher-appointments')}>
            <Text style={styles.link}>Planning</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listBlock}>
          {clubs.map((club) => (
            <View key={club.id} style={styles.clubCard}>
              <View style={styles.clubHeader}>
                <View style={styles.clubTitleRow}>
                  <Text style={styles.cardTitle}>{club.name}</Text>
                  <View
                    style={[
                      styles.badge,
                      club.status === 'Actif' ? styles.badgeActive : styles.badgePending,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        club.status === 'Actif' ? styles.badgeTextActive : styles.badgeTextPending,
                      ]}
                    >
                      {club.status}
                    </Text>
                  </View>
                </View>
                <View style={styles.payout}>
                  <Text style={styles.payoutLabel}>Solde</Text>
                  <Text style={styles.payoutValue}>{club.payout}</Text>
                </View>
              </View>
              <Text style={styles.cardMeta}>{club.role}</Text>
              <View style={styles.metaRow}>
                <Ionicons name="time-outline" size={14} color={palette.gray} />
                <Text style={styles.cardMeta}>Prochain: {club.nextSlot}</Text>
              </View>
              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.secondary}
                  onPress={() => navigation.navigate('teacher-community')}
                >
                  <Text style={styles.secondaryText}>Messages</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => navigation.navigate('teacher-appointments')}
                >
                  <Text style={styles.primaryBtnText}>Bloc horaires</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <TeacherBottomNav current="teacher-clubs" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background },
  hero: {
    paddingTop: 6,
    paddingBottom: 22,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    marginBottom: 10,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 20, fontWeight: '700', color: palette.surface },
  subtitle: { color: 'rgba(255, 255, 255, 0.85)', fontSize: 13 },
  addButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteCard: {
    backgroundColor: palette.surface,
    marginHorizontal: 16,
    marginBottom: 14,
    marginTop: -16,
    padding: 14,
    borderRadius: 18,
    borderLeftWidth: 4,
    borderLeftColor: palette.primary,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  inviteTitle: { fontSize: 15, fontWeight: '700', color: palette.text },
  inviteMeta: { color: palette.gray, fontSize: 13 },
  listBlock: { paddingHorizontal: 16, gap: 12 },
  card: {
    backgroundColor: palette.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.border,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: { color: palette.text, fontSize: 16, fontWeight: '700' },
  cardMeta: { color: palette.gray, fontSize: 13 },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: palette.text },
  link: { color: palette.primaryDark, fontWeight: '700' },
  clubCard: {
    backgroundColor: palette.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.border,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 3,
  },
  clubHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  clubTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeActive: { backgroundColor: '#E7F6EF' },
  badgePending: { backgroundColor: '#FEF3C7' },
  badgeText: { fontWeight: '700', fontSize: 12 },
  badgeTextActive: { color: palette.success },
  badgeTextPending: { color: palette.warning },
  payout: {
    alignItems: 'flex-end',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#FFF4E8',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F4D9C2',
  },
  payoutLabel: { color: palette.gray, fontSize: 12 },
  payoutValue: { color: palette.primaryDark, fontWeight: '700', fontSize: 15 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionsRow: { flexDirection: 'row', gap: 10 },
  secondary: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FAFAF9',
  },
  secondaryText: { color: palette.text, fontWeight: '700', fontSize: 13 },
  primaryBtn: {
    flex: 1,
    backgroundColor: palette.primary,
    borderRadius: 999,
    alignItems: 'center',
    paddingVertical: 10,
  },
  primaryBtnCompact: { paddingHorizontal: 14, paddingVertical: 10, flex: 0 },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
