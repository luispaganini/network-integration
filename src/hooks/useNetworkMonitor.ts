import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import * as Network from 'expo-network';
import { useEffect, useState } from 'react';

export function useNetworkMonitor() {
  const [netInfo, setNetInfo] = useState<NetInfoState | null>(null);
  const [expoIp, setExpoIp] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetInfo(state);
    });

    const fetchIp = async () => {
      try {
        const ip = await Network.getIpAddressAsync();
        setExpoIp(ip);
      } catch (error) {
        setExpoIp('Indisponível');
      }
    };

    fetchIp();

    return () => unsubscribe();
  }, []);

  const isWifi = netInfo?.type === 'wifi';
  const isCellular = netInfo?.type === 'cellular';
  const isConnected = (netInfo?.isConnected && netInfo?.isInternetReachable !== false) ?? null;

  return {
    netInfo,
    expoIp,
    isWifi,
    isCellular,
    isConnected,
  };
}
