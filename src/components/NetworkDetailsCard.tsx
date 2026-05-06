import { NetInfoState } from '@react-native-community/netinfo';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../styles/theme';

interface NetworkDetailsCardProps {
  netInfo: NetInfoState;
  expoIp: string | null;
  isWifi: boolean;
  isCellular: boolean;
  isConnected: boolean | null;
}

export function NetworkDetailsCard({
  netInfo,
  expoIp,
  isWifi,
  isCellular,
  isConnected
}: NetworkDetailsCardProps) {

  let cardColor = theme.colors.disconnected;
  let cardTitle = 'Sem Conexão';

  if (isWifi) {
    cardColor = theme.colors.wifi;
    cardTitle = 'Rede Wi-Fi (Real)';
  } else if (isCellular) {
    cardColor = theme.colors.cellular;
    cardTitle = 'Rede Celular (Real)';
  } else if (isConnected) {
    cardColor = theme.colors.connected;
    cardTitle = `Conectado: ${netInfo.type.toUpperCase()}`;
  }

  const wifiDetails = netInfo.type === 'wifi' ? netInfo.details : null;
  const cellularDetails = netInfo.type === 'cellular' ? netInfo.details : null;

  const isExpensive = netInfo.type !== 'none' && netInfo.type !== 'unknown'
    ? netInfo.details?.isConnectionExpensive
    : false;

  const localIp = wifiDetails?.ipAddress || expoIp || 'Indisponível';

  return (
    <View style={[styles.card, { borderTopColor: cardColor }]}>
      <Text style={[styles.cardTitle, { color: cardColor }]}>
        {cardTitle}
      </Text>

      <View style={styles.dataGrid}>
        <DataRow label="Tipo de Conexão" value={netInfo.type.toUpperCase()} />

        {cellularDetails && (
          <>
            <DataRow
              label="Geração (3G/4G/5G)"
              value={cellularDetails.cellularGeneration?.toUpperCase() || 'Desconhecido'}
            />
            <DataRow
              label="Operadora"
              value={cellularDetails.carrier || 'Desconhecida'}
            />
          </>
        )}

        {wifiDetails && (
          <>
            <DataRow
              label="Força do Sinal"
              value={wifiDetails.strength ? `${wifiDetails.strength}%` : 'Indisponível'}
            />
            <DataRow
              label="Frequência"
              value={wifiDetails.frequency ? `${wifiDetails.frequency} MHz` : 'Indisponível'}
            />
            <DataRow
              label="Velocidade do Link"
              value={wifiDetails.linkSpeed ? `${wifiDetails.linkSpeed} Mbps` : 'Indisponível'}
            />
            <DataRow
              label="BSSID (Mac)"
              value={wifiDetails.bssid || 'Oculto'}
            />
          </>
        )}

        <DataRow
          label="Conexão Tarifada"
          value={isExpensive ? 'Sim' : 'Não'}
        />

        <DataRow
          label="Endereço IP Local"
          value={localIp}
        />
      </View>
    </View>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.dataItem}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderTopWidth: 6,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: theme.spacing.lg,
  },
  dataGrid: {
    gap: 16,
  },
  dataItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  dataLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
    flex: 1,
  },
  dataValue: {
    fontSize: 14,
    color: theme.colors.textPrimary,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
});
