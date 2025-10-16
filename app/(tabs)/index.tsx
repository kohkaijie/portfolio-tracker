import { Home, LogOut, TrendingUp, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';

import { Button } from '../../src/components/ui/Button';
import { NavTab } from '../../src/components/ui/NavTab';
import { styles } from '../../src/styles/styles';

import { DiscussionsScreen } from '../../src/screens/DiscussionsScreen';
import { FriendsScreen } from '../../src/screens/FriendsScreen';
import { HomeDashboard } from '../../src/screens/HomeDashboard';
import { LoginScreen } from '../../src/screens/LoginScreen';
import { ProfileScreen } from '../../src/screens/ProfileScreen';

import type { Friend, Portfolio, Post } from '../../src/../types';

type Page = 'login' | 'dashboard' | 'profile' | 'friends' | 'discussions';

export default function PortfolioTracker() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [friends, setFriends] = useState<Friend[]>([
    { id: 1, email: 'alex@example.com', name: 'Alex', totalValue: 35000 },
    { id: 2, email: 'jordan@example.com', name: 'Jordan', totalValue: 28500 },
  ]);
  const [friendEmail, setFriendEmail] = useState('');
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);

  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: 'Alex',
      content: 'Just picked up more AAPL. Great long-term play! 📈',
      timestamp: '2h ago',
      likes: 12,
      replies: [{ id: 1, author: 'Jordan', content: 'I agree! Been holding for 5 years now.', timestamp: '1h ago' }],
    },
    { id: 2, author: 'Jordan', content: 'Anyone else bullish on ETH right now? DeFi is about to explode 🚀', timestamp: '4h ago', likes: 8, replies: [] },
  ]);
  const [newPost, setNewPost] = useState('');
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());

  const mockPortfolio: Portfolio = {
    stocks: [
      { symbol: 'AAPL', shares: 10, currentPrice: 228.5, value: 2285.0 },
      { symbol: 'GOOGL', shares: 5, currentPrice: 142.8, value: 714.0 },
    ],
    crypto: [
      { symbol: 'BTC', amount: 0.5, currentPrice: 42000, value: 21000 },
      { symbol: 'ETH', amount: 5, currentPrice: 2500, value: 12500 },
    ],
  };

  const totalStocksValue = mockPortfolio.stocks.reduce((sum, s) => sum + s.value, 0);
  const totalCryptoValue = mockPortfolio.crypto.reduce((sum, c) => sum + c.value, 0);
  const totalPortfolioValue = totalStocksValue + totalCryptoValue;

  const handleLogin = () => {
    if (email && password) {
      setIsAuthenticated(true);
      setUser({ email, name: email.split('@')[0] });
      setCurrentPage('dashboard');
      setEmail(''); setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('login');
    setSelectedFriend(null);
  };

  const handleAddFriend = () => {
    if (friendEmail && friendEmail !== user?.email) {
      const newFriend: Friend = {
        id: friends.length + 1,
        email: friendEmail,
        name: friendEmail.split('@')[0],
        totalValue: Math.floor(Math.random() * 50000) + 10000,
      };
      setFriends([...friends, newFriend]);
      setFriendEmail('');
    }
  };

  const handleRemoveFriend = (friendId: number) => {
    setFriends(friends.filter((f) => f.id !== friendId));
    if (selectedFriend?.id === friendId) setSelectedFriend(null);
  };

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: posts.length + 1,
      author: user?.name ?? 'You',
      content: newPost,
      timestamp: 'now',
      likes: 0,
      replies: [],
    };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleLike = (postId: number) => {
    const newLiked = new Set(likedPosts);
    newLiked.has(postId) ? newLiked.delete(postId) : newLiked.add(postId);
    setLikedPosts(newLiked);
    setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + (newLiked.has(postId) ? 1 : -1) } : p)));
  };

  const handleReplySubmit = (postId: number) => {
    if (!replyText.trim()) return;
    setPosts(posts.map((p) =>
      p.id === postId
        ? { ...p, replies: [...p.replies, { id: p.replies.length + 1, author: user?.name ?? 'You', content: replyText, timestamp: 'now' }] }
        : p
    ));
    setReplyText('');
    setReplyingTo(null);
  };

  const getFriendPortfolio = (friendId: number): Portfolio => {
    const friendPortfolios: Record<number, Portfolio> = {
      1: {
        stocks: [
          { symbol: 'MSFT', shares: 8, currentPrice: 415.0, value: 3320.0 },
          { symbol: 'AMZN', shares: 3, currentPrice: 195.5, value: 586.5 },
        ],
        crypto: [{ symbol: 'BTC', amount: 0.75, currentPrice: 42000, value: 31500 }],
      },
      2: {
        stocks: [{ symbol: 'TSLA', shares: 12, currentPrice: 245.0, value: 2940.0 }],
        crypto: [
          { symbol: 'ETH', amount: 10, currentPrice: 2500, value: 25000 },
          { symbol: 'SOL', amount: 50, currentPrice: 112, value: 5600 },
        ],
      },
    };
    return friendPortfolios[friendId] || { stocks: [], crypto: [] };
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      {isAuthenticated && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Portfolio</Text>
          <Button title="" onPress={handleLogout} style={{ paddingHorizontal: 8 }}>
            {/* Not using children; keep icon button with TouchableOpacity if you prefer */}
          </Button>
          <LogOut size={24} color="#ef4444" onPress={handleLogout} />
        </View>
      )}

      {/* Navigation */}
      {isAuthenticated && (
        <View style={styles.navBar}>
          <NavTab label="Home" icon={Home} isActive={currentPage === 'dashboard'} onPress={() => setCurrentPage('dashboard')} />
          <NavTab label="Profile" icon={User} isActive={currentPage === 'profile'} onPress={() => setCurrentPage('profile')} />
          <NavTab label="Friends" icon={User} isActive={currentPage === 'friends'} onPress={() => setCurrentPage('friends')} />
          <NavTab label="Chat" icon={TrendingUp} isActive={currentPage === 'discussions'} onPress={() => setCurrentPage('discussions')} />
        </View>
      )}

      {/* Main Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.scrollContent,
          currentPage === 'login' && styles.scrollContentCentered,
        ]}>
        {currentPage === 'login' && (
          <LoginScreen
            email={email}
            password={password}
            setEmail={setEmail}
            setPassword={setPassword}
            onLogin={handleLogin}
          />
        )}

        {isAuthenticated && currentPage === 'dashboard' && <HomeDashboard portfolio={mockPortfolio} />}

        {isAuthenticated && currentPage === 'profile' && (
          <ProfileScreen user={user} totalPortfolioValue={totalPortfolioValue} />
        )}

        {isAuthenticated && currentPage === 'friends' && (
          <FriendsScreen
            friends={friends}
            friendEmail={friendEmail}
            setFriendEmail={setFriendEmail}
            onAddFriend={handleAddFriend}
            onRemoveFriend={handleRemoveFriend}
            selectedFriend={selectedFriend}
            setSelectedFriend={setSelectedFriend}
            getFriendPortfolio={getFriendPortfolio}
          />
        )}

        {isAuthenticated && currentPage === 'discussions' && (
          <DiscussionsScreen
            userName={user?.name}
            posts={posts}
            newPost={newPost}
            setNewPost={setNewPost}
            onPost={handlePostSubmit}
            likedPosts={likedPosts}
            onToggleLike={handleLike}
            replyingTo={replyingTo}
            setReplyingTo={setReplyingTo}
            replyText={replyText}
            setReplyText={setReplyText}
            onReplySubmit={handleReplySubmit}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
