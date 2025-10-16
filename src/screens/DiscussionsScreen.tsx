import { Heart } from 'lucide-react-native';
import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { Post } from '../../types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { styles } from '../styles/styles';

type Props = {
  userName: string | undefined;
  posts: Post[];
  newPost: string;
  setNewPost: (s: string) => void;
  onPost: () => void;
  likedPosts: Set<number>;
  onToggleLike: (postId: number) => void;
  replyingTo: number | null;
  setReplyingTo: (id: number | null) => void;
  replyText: string;
  setReplyText: (s: string) => void;
  onReplySubmit: (postId: number) => void;
};

export const DiscussionsScreen: React.FC<Props> = ({
  posts, newPost, setNewPost, onPost, likedPosts, onToggleLike,
  replyingTo, setReplyingTo, replyText, setReplyText, onReplySubmit,
}) => (
  <>
    <Text style={styles.title}>Discussions</Text>
    <Card>
      <Text style={styles.cardTitle}>What's on your mind?</Text>
      <TextInput
        style={styles.textarea}
        placeholder="Share your thoughts..."
        placeholderTextColor="#6b7280"
        value={newPost}
        onChangeText={setNewPost}
        multiline
      />
      <Button title="Post" onPress={onPost} disabled={!newPost.trim()} />
    </Card>

    {posts.map((post) => (
      <View key={post.id}>
        <Card>
          <Text style={styles.postAuthor}>{post.author}</Text>
          <Text style={styles.postTimestamp}>{post.timestamp}</Text>
          <Text style={styles.postContent}>{post.content}</Text>

          <View style={styles.postActions}>
            <TouchableOpacity style={styles.postAction} onPress={() => onToggleLike(post.id)}>
              <Heart size={16} color={likedPosts.has(post.id) ? '#3b82f6' : '#9ca3af'} fill={likedPosts.has(post.id) ? '#3b82f6' : 'none'} />
              <Text style={styles.postActionText}>{post.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.postAction} onPress={() => setReplyingTo(replyingTo === post.id ? null : post.id)}>
              <Text style={styles.postActionText}>💬 {post.replies.length}</Text>
            </TouchableOpacity>
          </View>

          {post.replies.length > 0 && (
            <View style={styles.replyContainer}>
              {post.replies.map((reply) => (
                <View key={reply.id} style={styles.reply}>
                  <Text style={styles.replyAuthor}>{reply.author}</Text>
                  <Text style={styles.replyText}>{reply.content}</Text>
                  <Text style={styles.replyTime}>{reply.timestamp}</Text>
                </View>
              ))}
            </View>
          )}

          {replyingTo === post.id && (
            <View style={styles.replyInput}>
              <TextInput
                style={[styles.textarea, { marginBottom: 8 }]}
                placeholder="Write a reply..."
                placeholderTextColor="#6b7280"
                value={replyText}
                onChangeText={setReplyText}
              />
              <View style={styles.buttonRow}>
                <Button title="Reply" onPress={() => onReplySubmit(post.id)} style={{ flex: 1 }} disabled={!replyText.trim()} />
                <Button title="Cancel" variant="outline" onPress={() => { setReplyingTo(null); setReplyText(''); }} style={{ flex: 1 }} />
              </View>
            </View>
          )}
        </Card>
      </View>
    ))}
  </>
);
