import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActionSheetIOS,
  Alert,
  Animated,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { colors, font, radius, spacing } from '../theme';
import { Avatar } from '../components/ui';
import { useApp } from '../data/store';
import { clockTime } from '../utils';
import { Message } from '../types';
import { RootScreenProps } from '../navigation/types';

const QUICK_REPLIES = [
  'Yes, I can do this 👍',
  'What is your budget?',
  'I am interested',
  'Where exactly?',
  'Thank you!',
];

function ReadReceipt({ message, isMe, otherId }: { message: Message; isMe: boolean; otherId: string }) {
  if (!isMe) return null;
  const seen = message.seenBy?.includes(otherId);
  return (
    <View style={{ flexDirection: 'row', alignSelf: 'flex-end', marginTop: 2, marginRight: 2 }}>
      <Ionicons
        name={seen ? 'checkmark-done' : 'checkmark-done-outline'}
        size={13}
        color={seen ? '#34B7F1' : colors.muted}
      />
    </View>
  );
}

function MessageBubble({
  item,
  isMe,
  otherId,
  onLongPress,
}: {
  item: Message;
  isMe: boolean;
  otherId: string;
  onLongPress: (msg: Message) => void;
}) {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  }, []);

  if (item.deleted) {
    return (
      <View style={[styles.bubbleRow, isMe ? styles.rowMine : styles.rowOther]}>
        <View style={[styles.bubble, styles.bubbleDeleted]}>
          <Ionicons name="ban-outline" size={12} color={colors.muted} style={{ marginRight: 4 }} />
          <Text style={styles.deletedText}>Message deleted</Text>
        </View>
      </View>
    );
  }

  if (item.type === 'contact') {
    return (
      <Animated.View style={[styles.bubbleRow, isMe ? styles.rowMine : styles.rowOther, { transform: [{ scale: scaleAnim }] }]}>
        <Pressable
          onLongPress={() => onLongPress(item)}
          style={[styles.contactCard, isMe ? styles.contactCardMe : styles.contactCardOther]}
        >
          <View style={styles.contactIcon}>
            <Ionicons name="person" size={20} color={colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.contactName, isMe && { color: colors.text }]}>{item.text}</Text>
            <Text style={[styles.contactPhone, isMe && { color: colors.subtext }]}>{item.contactPhone}</Text>
          </View>
          <TouchableOpacity
            style={styles.callBtn}
            onPress={() => item.contactPhone && Linking.openURL(`tel:${item.contactPhone}`)}
          >
            <Ionicons name="call" size={16} color={colors.white} />
          </TouchableOpacity>
        </Pressable>
        <ReadReceipt message={item} isMe={isMe} otherId={otherId} />
      </Animated.View>
    );
  }

  if (item.type === 'image' && item.imageUrl) {
    return (
      <Animated.View style={[styles.bubbleRow, isMe ? styles.rowMine : styles.rowOther, { transform: [{ scale: scaleAnim }] }]}>
        <Pressable onLongPress={() => onLongPress(item)}>
          <Image
            source={{ uri: item.imageUrl }}
            style={[styles.imageMsg, isMe ? { borderBottomRightRadius: 4 } : { borderBottomLeftRadius: 4 }]}
            resizeMode="cover"
          />
          <Text style={[styles.msgTime, { paddingHorizontal: 6, paddingBottom: 4, textAlign: isMe ? 'right' : 'left' }]}>
            {clockTime(item.createdAt)}
          </Text>
          <ReadReceipt message={item} isMe={isMe} otherId={otherId} />
        </Pressable>
      </Animated.View>
    );
  }

  if (item.type === 'file' && item.fileUrl) {
    return (
      <Animated.View style={[styles.bubbleRow, isMe ? styles.rowMine : styles.rowOther, { transform: [{ scale: scaleAnim }] }]}>
        <Pressable
          onLongPress={() => onLongPress(item)}
          onPress={() => item.fileUrl && Linking.openURL(item.fileUrl)}
          style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}
        >
          <View style={styles.fileRow}>
            <View style={styles.fileIcon}>
              <Ionicons name="document-text" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.msgText, isMe && { color: colors.text }]} numberOfLines={1}>{item.fileName ?? 'File'}</Text>
              <Text style={styles.msgTime}>Tap to open</Text>
            </View>
            <Ionicons name="download-outline" size={18} color={isMe ? colors.subtext : colors.muted} />
          </View>
          <ReadReceipt message={item} isMe={isMe} otherId={otherId} />
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.bubbleRow, isMe ? styles.rowMine : styles.rowOther, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        onLongPress={() => onLongPress(item)}
        style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}
      >
        <Text style={[styles.msgText, isMe && { color: colors.text }]}>{item.text}</Text>
        <View style={styles.msgFooter}>
          <Text style={styles.msgTime}>{clockTime(item.createdAt)}</Text>
          <ReadReceipt message={item} isMe={isMe} otherId={otherId} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function ChatScreen({ navigation, route }: RootScreenProps<'Chat'>) {
  const { getRequest, sendMessage, deleteMessage, markSeen, sendImageMessage, sendFileMessage, shareContact, user } = useApp();
  const request = getRequest(route.params.requestId);
  const [text, setText] = useState('');
  const [uploading, setUploading] = useState(false);
  const listRef = useRef<FlatList>(null);
  const inputRef = useRef<TextInput>(null);
  const me = user?.id ?? '';

  const other = useMemo(() => {
    if (route.params.withId) {
      return { id: route.params.withId, name: route.params.withName ?? 'User' };
    }
    if (!request) return null;
    if (request.ownerId === me) {
      const first = request.offers.find((o) => o.helper.id !== me)?.helper;
      return first ? { id: first.id, name: first.name } : null;
    }
    return { id: request.ownerId, name: request.ownerName };
  }, [request?.id, route.params.withId, me]);

  const thread = useMemo(() => {
    if (!request || !other) return [];
    return request.messages.filter((m) => {
      if (m.to) {
        return (
          (m.senderId === me && m.to === other.id) ||
          (m.senderId === other.id && m.to === me)
        );
      }
      return m.senderId === me || m.senderId === other.id;
    });
  }, [request?.messages, other?.id, me]);

  // Mark incoming messages as seen when they're displayed
  useEffect(() => {
    if (!request || !other || thread.length === 0) return;
    const unseenFromOther = thread
      .filter((m) => m.senderId === other.id && !(m.seenBy ?? []).includes(me) && !m.deleted)
      .map((m) => m.id);
    if (unseenFromOther.length > 0) {
      markSeen(request.id, unseenFromOther);
    }
  }, [thread.length]);

  useEffect(() => {
    const t = setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 120);
    return () => clearTimeout(t);
  }, [thread.length]);

  if (!request) return null;

  const send = (body: string) => {
    const t = body.trim();
    if (!t || !other) return;
    sendMessage(request.id, { senderId: me, to: other.id, text: t, type: 'text' });
    setText('');
  };

  const handleLongPress = useCallback((msg: Message) => {
    if (msg.deleted) return;
    const isMe = msg.senderId === me;
    if (!isMe) return; // only sender can delete

    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { options: ['Delete Message', 'Cancel'], destructiveButtonIndex: 0, cancelButtonIndex: 1 },
        (i) => { if (i === 0) deleteMessage(request.id, msg.id); }
      );
    } else {
      Alert.alert('Delete Message', 'This message will be deleted for everyone.', [
        { text: 'Delete', style: 'destructive', onPress: () => deleteMessage(request.id, msg.id) },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  }, [me, request?.id]);

  const handleAttach = () => {
    if (!other) return;
    Alert.alert('Share', 'What would you like to share?', [
      {
        text: '📷 Photo',
        onPress: async () => {
          const res = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            quality: 0.8,
          });
          if (!res.canceled && res.assets[0]) {
            setUploading(true);
            try { await sendImageMessage(request.id, other.id, res.assets[0].uri); }
            finally { setUploading(false); }
          }
        },
      },
      {
        text: '📎 File / PDF',
        onPress: async () => {
          const res = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
          if (!res.canceled && res.assets[0]) {
            setUploading(true);
            try { await sendFileMessage(request.id, other.id, res.assets[0].uri, res.assets[0].name); }
            finally { setUploading(false); }
          }
        },
      },
      {
        text: '📞 Share My Number',
        onPress: () => {
          if (!user?.phone) {
            Alert.alert('No phone number', 'Add your phone number in your profile first.');
            return;
          }
          Alert.alert('Share Number', `Share ${user.phone} with ${other.name}?`, [
            { text: 'Share', onPress: () => shareContact(request.id, other.id) },
            { text: 'Cancel', style: 'cancel' },
          ]);
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const otherName = other?.name ?? request.ownerName;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={12} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.avatarWrap}>
          <Avatar name={otherName} size={40} />
          <View style={styles.onlineDot} />
        </View>
        <View style={{ flex: 1, marginLeft: spacing.sm }}>
          <Text style={styles.headerName} numberOfLines={1}>{otherName}</Text>
          <Text style={styles.sub} numberOfLines={1}>{request.title}</Text>
        </View>
        <TouchableOpacity
          style={styles.headerAction}
          onPress={() => navigation.navigate('RequestDetail', { id: request.id })}
          hitSlop={12}
        >
          <Ionicons name="information-circle-outline" size={22} color={colors.subtext} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'android' ? 20 : 0}
      >
        <FlatList
          ref={listRef}
          data={thread}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <MessageBubble
              item={item}
              isMe={item.senderId === me}
              otherId={other?.id ?? ''}
              onLongPress={handleLongPress}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            thread.length > 0 ? null : (
              <View style={styles.empty}>
                <View style={styles.emptyIcon}>
                  <Ionicons name="chatbubble-ellipses" size={32} color={colors.primary} />
                </View>
                <Text style={styles.emptyTitle}>Start the conversation</Text>
                <Text style={styles.emptyText}>
                  Say hello to {otherName.split(' ')[0]} about{'\n'}"{request.title}"
                </Text>
              </View>
            )
          }
        />

        {thread.length === 0 && (
          <View style={styles.quickRow}>
            <FlatList
              data={QUICK_REPLIES}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(q) => q}
              contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: 8 }}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.quickChip} onPress={() => send(item)} activeOpacity={0.8}>
                  <Text style={styles.quickText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* Input bar */}
        <View style={styles.inputBar}>
          <TouchableOpacity
            style={styles.attachBtn}
            onPress={handleAttach}
            disabled={uploading}
            activeOpacity={0.8}
          >
            <Ionicons name={uploading ? 'hourglass-outline' : 'attach'} size={22} color={colors.subtext} />
          </TouchableOpacity>
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Type a message…"
            placeholderTextColor={colors.muted}
            value={text}
            onChangeText={setText}
            onSubmitEditing={() => send(text)}
            returnKeyType="send"
            multiline
          />
          <TouchableOpacity
            style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]}
            onPress={() => send(text)}
            disabled={!text.trim()}
            activeOpacity={0.85}
          >
            <Ionicons name="send" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F8FA' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  backBtn: {
    width: 36, height: 36, alignItems: 'center', justifyContent: 'center',
    borderRadius: 18, backgroundColor: colors.screen,
  },
  avatarWrap: { position: 'relative', marginLeft: 4 },
  onlineDot: {
    position: 'absolute', bottom: 1, right: 1,
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: '#4CAF50', borderWidth: 2, borderColor: colors.white,
  },
  headerName: { fontSize: font.body, fontWeight: '800', color: colors.text },
  sub: { fontSize: font.tiny, color: colors.muted, marginTop: 1 },
  headerAction: {
    width: 36, height: 36, alignItems: 'center', justifyContent: 'center',
  },

  list: { padding: spacing.lg, paddingBottom: spacing.md, flexGrow: 1 },

  bubbleRow: { flexDirection: 'row', marginVertical: 2, alignItems: 'flex-end' },
  rowMine: { justifyContent: 'flex-end' },
  rowOther: { justifyContent: 'flex-start' },

  bubble: {
    maxWidth: '78%',
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  bubbleMe: { backgroundColor: colors.bubbleMe, borderBottomRightRadius: 4 },
  bubbleOther: { backgroundColor: colors.white, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: colors.border },
  bubbleDeleted: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.screen, borderRadius: radius.lg,
    paddingHorizontal: 14, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border,
  },
  deletedText: { fontSize: font.small, color: colors.muted, fontStyle: 'italic' },

  msgText: { fontSize: font.body, color: colors.text, lineHeight: 21 },
  msgFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4, marginTop: 4 },
  msgTime: { fontSize: 10, color: colors.muted },

  imageMsg: {
    width: 220, height: 180, borderRadius: radius.lg,
    backgroundColor: colors.screen,
  },

  fileRow: { flexDirection: 'row', alignItems: 'center', gap: 10, maxWidth: 220 },
  fileIcon: {
    width: 40, height: 40, borderRadius: 10,
    backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center',
  },

  contactCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    maxWidth: 260, borderRadius: radius.lg, padding: 12,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: { width: 0, height: 1 },
  },
  contactCardMe: { backgroundColor: colors.bubbleMe, borderBottomRightRadius: 4 },
  contactCardOther: { backgroundColor: colors.white, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: colors.border },
  contactIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  contactName: { fontSize: font.body, fontWeight: '700', color: colors.text },
  contactPhone: { fontSize: font.small, color: colors.subtext, marginTop: 1 },
  callBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },

  empty: { alignItems: 'center', paddingTop: 60, gap: 12, paddingHorizontal: spacing.xl },
  emptyIcon: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  emptyText: { color: colors.muted, fontSize: font.body, textAlign: 'center', lineHeight: 22 },

  quickRow: { paddingVertical: spacing.sm },
  quickChip: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: colors.white,
  },
  quickText: { fontSize: font.small, color: colors.primaryDark, fontWeight: '600' },

  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
    gap: 8,
  },
  attachBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.screen, alignItems: 'center', justifyContent: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: colors.screen,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 11,
    paddingBottom: 11,
    maxHeight: 120,
    fontSize: font.body,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sendBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: colors.muted },
});
