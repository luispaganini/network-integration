import React from 'react';
import { StyleSheet, View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useNetworkMonitor } from '../hooks/useNetworkMonitor';
import { NetworkStatusBadge } from '../components/NetworkStatusBadge';
import { NetworkDetailsCard } from '../components/NetworkDetailsCard';
import { theme } from '../styles/theme';

export function NetworkMonitorScreen() {
  const { netInfo, expoIp, isWifi, isCellular, isConnected } = useNetworkMonitor();

  if (!netInfo) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.wifi} />
        <Text style={styles.loadingText}>Lendo dados da rede...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Monitor de Rede</Text>
          <Text style={styles.headerSubtitle}>
            Altere a rede do seu aparelho (Wi-Fi/Dados) para ver os dados atualizarem em tempo real.
          </Text>
        </View>

        <NetworkStatusBadge isConnected={isConnected} />

        <NetworkDetailsCard 
          netInfo={netInfo}
          expoIp={expoIp}
          isWifi={isWifi}
          isCellular={isCellular}
          isConnected={isConnected}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  container: {
    padding: theme.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    marginTop: theme.spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
