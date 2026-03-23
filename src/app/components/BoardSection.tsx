import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-c526aa4e`;

interface Post {
  id: string;
  title: string;
  category: string;
  content: string;
  createdAt: string;
}

export default function BoardSection() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_BASE}/posts?limit=4`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Failed to fetch posts:', response.status, errorText);
        throw new Error('Failed to fetch posts');
      }
      
      const data = await response.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="board" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-white to-gray-50/30">
      <div className="max-w-7xl mx-auto">
        <h2
          className="font-['Playfair_Display'] text-4xl md:text-5xl leading-[1.15] tracking-tight mb-20 text-center text-black"
        >
          게시판
        </h2>
        
        <div className="space-y-2">
          {loading ? (
            <div className="text-center text-black/40 py-12">로딩 중...</div>
          ) : posts.length === 0 ? (
            <div className="text-center text-black/40 py-12">아직 게시글이 없습니다</div>
          ) : (
            posts.map((post, index) => (
              <div
                key={post.id}
                className="block border-b border-black/5 py-6 hover:bg-gray-50/50 transition-colors px-6 -mx-6"
              >
                <Link
                  to={`/post/${post.id}`}
                >
                  <div className="flex items-start gap-4 md:gap-6">
                    <span className="text-sm text-black/40 font-medium min-w-[80px] md:min-w-[100px] pt-0.5">
                      [{post.category}]
                    </span>
                    <h3 className="flex-1 text-base md:text-lg text-black/80 hover:text-black transition-colors">
                      {post.title}
                    </h3>
                    <span className="text-sm text-black/30 whitespace-nowrap">
                      {new Date(post.createdAt).toLocaleDateString('ko-KR', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                      })}
                    </span>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}