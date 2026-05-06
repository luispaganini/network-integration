import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { theme } from '../styles/theme';

interface NetworkStatusBadgeProps {
  isConnected: boolean | null;
}

export function NetworkStatusBadge({ isConnected }: NetworkStatusBadgeProps) {
  return (
    <View 
      style={[
        styles.statusBadge, 
        { backgroundColor: isConnected ? theme.colors.successBg : theme.colors.errorBg }
      ]}
    >
      <Text 
        style={[
          styles.statusText, 
          { color: isConnected ? theme.colors.successText : theme.colors.errorText }
        ]}
      >
        Status: {isConnected ? 'Online' : 'Offline'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statusBadge: {
    alignSelf: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  statusText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
});
