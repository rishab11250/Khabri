/**
 * Manages single circle queries, invite clipboard/share helpers, contact suggestions,
 * shared watch additions, and member removal mutations.
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Clipboard from 'expo-clipboard';
import * as Contacts from 'expo-contacts';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Share } from 'react-native';

import { api } from '@/lib/api';

/**
 * Screen state hook for Circle detail view (`circles/[id]`).
 *
 * @param {string|string[]} id - Route parameter identifying the circle.
 * @returns {object} Circle details, user watches, invite actions, and mutation handlers.
 */
export function useCircleDetail(id) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const circleId = String(id ?? '');

  const [copied, setCopied] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState('');

  const circleQuery = useQuery({
    queryKey: ['circle', circleId],
    queryFn: () => api.getCircle(circleId),
    enabled: Boolean(circleId),
  });

  const watchesQuery = useQuery({
    queryKey: ['watches'],
    queryFn: api.getWatches,
  });

  const addWatchMutation = useMutation({
    mutationFn: (sourceId) => api.addCircleWatch(circleId, sourceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circle', circleId] });
      queryClient.invalidateQueries({ queryKey: ['circles'] });
      queryClient.invalidateQueries({ queryKey: ['watches'] });
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
    onError: (err) => setError(err?.message || t('common.errorGeneric')),
  });

  const removeMemberMutation = useMutation({
    mutationFn: (userId) => api.removeCircleMember(circleId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circle', circleId] });
      queryClient.invalidateQueries({ queryKey: ['circles'] });
    },
    onError: (err) => setError(err?.message || t('common.errorGeneric')),
  });

  const circle = circleQuery.data?.circle;
  const userWatches = watchesQuery.data?.watches ?? [];

  const copyInviteCode = async () => {
    if (!circle?.inviteCode) return;
    try {
      await Clipboard.setStringAsync(circle.inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      setError(err?.message || t('common.errorGeneric'));
    }
  };

  const shareInvite = async () => {
    if (!circle) return;
    try {
      await Share.share({
        message: `Join my Khabri Circle "${circle.name}" with code ${circle.inviteCode} (khabri://circles/join?code=${circle.inviteCode})`,
      });
    } catch (err) {
      setError(err?.message || t('common.errorGeneric'));
    }
  };

  const pickContacts = async () => {
    setError('');
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status !== 'granted') return;
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
        pageSize: 15,
      });
      setContacts(data.filter((c) => c.name));
    } catch (err) {
      setError(err?.message || t('common.errorGeneric'));
    }
  };

  return {
    circle,
    userWatches,
    isLoading: circleQuery.isLoading,
    queryError: circleQuery.error?.message,
    copied,
    contacts,
    error,
    copyInviteCode,
    shareInvite,
    pickContacts,
    isAddingWatch: addWatchMutation.isPending,
    addWatch: (sourceId) => addWatchMutation.mutate(sourceId),
    removeMember: (userId) => removeMemberMutation.mutate(userId),
  };
}
