import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { fetchAPI } from '../../lib/supabase';
import { Helmet } from 'react-helmet-async';

interface Post {
  id: string;
  title: string;
  category: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await fetchAPI(`/posts/${id}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch post');
      }
      
      const data = await response.json();
      setPost(data.post);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black/40">로딩 중...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="text-black/40">게시글을 찾을 수 없습니다</div>
          <Link
            to="/"
            className="inline-block border border-black/20 text-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition-all"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - pilates illy</title>
        <meta name="description" content={post.content.replace(/<[^>]*>/g, '').substring(0, 160)} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.content.replace(/<[^>]*>/g, '').substring(0, 160)} />
        <meta property="og:type" content="article" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-black/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex items-center justify-between h-20">
              <Link to="/" className="font-['Playfair_Display'] text-xl tracking-wide text-black">
                PILATES ILLY
              </Link>
              <Link
                to="/"
                className="flex items-center gap-2 text-sm text-black/70 hover:text-black transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                홈으로
              </Link>
            </div>
          </div>
        </nav>

        {/* Content */}
        <article className="pt-32 pb-20 px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            {/* Category */}
            <div className="mb-4">
              <span className="inline-block text-sm text-black/40 font-medium">
                [{post.category}]
              </span>
            </div>

            {/* Title */}
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight text-black mb-6">
              {post.title}
            </h1>

            {/* Date */}
            <div className="text-sm text-black/40 mb-12 pb-8 border-b border-black/5">
              {new Date(post.createdAt).toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>

            {/* Content */}
            <div
              className="prose prose-lg max-w-none prose-headings:font-['Playfair_Display'] prose-headings:text-black prose-p:text-black/70 prose-p:leading-relaxed prose-a:text-black prose-a:underline prose-img:rounded-2xl prose-img:my-8"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Back Button */}
            <div className="mt-16 pt-8 border-t border-black/5">
              <Link
                to="/"
                className="inline-flex items-center gap-2 border border-black/20 text-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                목록으로 돌아가기
              </Link>
            </div>
          </div>
        </article>

        {/* Footer */}
        <footer className="border-t border-black/5 py-12 px-6 lg:px-12 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center text-sm text-black/40">
              © 2026 pilates illy. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}