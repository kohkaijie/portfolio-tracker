import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1e293b' },
  safeArea: { flex: 1, backgroundColor: '#1e293b' },

  header: {
    backgroundColor: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },

  navBar: {
    backgroundColor: '#334155',
    borderBottomWidth: 1,
    borderBottomColor: '#475569',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navButton: { paddingVertical: 12, paddingHorizontal: 8, alignItems: 'center', flex: 1 },
  navButtonActive: { borderBottomWidth: 3, borderBottomColor: '#3b82f6' },
  navButtonText: { color: '#9ca3af', fontSize: 12, marginTop: 4 },
  navButtonTextActive: { color: '#60a5fa' },

  content: { flex: 1, padding: 16 },
  scrollContent: { paddingBottom: 20 },
  scrollContentCentered: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center', // centers vertically
    alignItems: 'center',     // centers horizontally
    backgroundColor: '#1e293b', // matches your dark background
    paddingHorizontal: 16,
  },


  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 16 },
  card: { backgroundColor: '#475569', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardHeader: { marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  cardSubtitle: { fontSize: 13, color: '#9ca3af', marginTop: 4 },
  cardContent: { gap: 12 },

  portfolioValue: { backgroundColor: '#1e40af', borderRadius: 12, padding: 20, marginBottom: 16 },
  portfolioValueLabel: { fontSize: 14, color: '#93c5fd', marginBottom: 4 },
  portfolioValueAmount: { fontSize: 32, fontWeight: 'bold', color: '#fff' },

  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDanger: { backgroundColor: '#dc2626' },
  buttonOutline: { backgroundColor: '#475569', borderWidth: 1, borderColor: '#64748b' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  buttonRow: { flexDirection: 'row', gap: 8 },

  input: {
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#fff',
    marginBottom: 12,
    fontSize: 14,
  },
  textarea: {
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#fff',
    marginBottom: 12,
    fontSize: 14,
    minHeight: 100,
    textAlignVertical: 'top',
  },

  portfolioItem: {
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  portfolioItemLeft: { flex: 1 },
  portfolioItemSymbol: { fontSize: 14, fontWeight: 'bold', color: '#fff' },
  portfolioItemDetails: { fontSize: 12, color: '#9ca3af', marginTop: 4 },
  portfolioItemValue: { fontSize: 14, fontWeight: 'bold', color: '#4ade80' },

  postCard: { backgroundColor: '#475569', borderRadius: 12, padding: 16, marginBottom: 12 },
  postAuthor: { fontSize: 15, fontWeight: 'bold', color: '#fff' },
  postTimestamp: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  postContent: { fontSize: 14, color: '#e2e8f0', marginVertical: 12, lineHeight: 20 },
  postActions: { flexDirection: 'row', gap: 16, marginVertical: 12 },
  postAction: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  postActionText: { fontSize: 12, color: '#9ca3af' },

  replyContainer: { backgroundColor: '#334155', borderLeftWidth: 2, borderLeftColor: '#475569', paddingLeft: 12, marginTop: 12 },
  reply: { backgroundColor: '#334155', borderRadius: 8, padding: 12, marginBottom: 8 },
  replyAuthor: { fontSize: 13, fontWeight: 'bold', color: '#fff' },
  replyText: { fontSize: 13, color: '#e2e8f0', marginTop: 4 },
  replyTime: { fontSize: 11, color: '#9ca3af', marginTop: 4 },
  replyInput: { backgroundColor: '#334155', borderRadius: 8, padding: 12, marginVertical: 12 },

  badge: { backgroundColor: '#475569', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginLeft: 8 },
  badgeText: { fontSize: 11, color: '#9ca3af' },

  friendCard: { backgroundColor: '#475569', borderRadius: 12, padding: 16, marginBottom: 12 },
});

