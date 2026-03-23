import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { supabase, API_BASE } from '../../lib/supabase';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function AdminWrite() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('공지');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const quillRef = useRef<ReactQuill>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  };

  const handleImageUpload = async () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);

      try {
        const { data: { session } } = await supabase.auth.getSession();
        const response = await fetch(`${API_BASE}/upload`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session?.access_token}`,
          },
          body: formData,
        });

        if (!response.ok) {
          throw new Error('Upload failed');
        }

        const data = await response.json();
        const quill = quillRef.current?.getEditor();
        if (quill) {
          const range = quill.getSelection();
          quill.insertEmbed(range?.index || 0, 'image', data.url);
        }
      } catch (error) {
        console.error('Image upload error:', error);
        alert('이미지 업로드에 실패했습니다.');
      }
    };
  };

  const modules = {
    toolbar: {
      container: [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'align': [] }],
        ['link', 'image'],
        ['clean']
      ],
      handlers: {
        image: handleImageUpload
      }
    }
  };

  const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet',
    'align',
    'link', 'image'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/admin/login');
        return;
      }

      const response = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          title,
          category,
          content,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      const data = await response.json();
      navigate(`/post/${data.post.id}`);
    } catch (error) {
      console.error('Error creating post:', error);
      setError('게시글 작성에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black/40">인증 확인 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="font-['Playfair_Display'] text-xl tracking-wide text-black">
              PILATES ILLY
            </Link>
            <div className="flex items-center gap-4">
              <button
                onClick={handleLogout}
                className="text-sm text-black/70 hover:text-black transition-colors"
              >
                로그아웃
              </button>
              <Link
                to="/"
                className="flex items-center gap-2 text-sm text-black/70 hover:text-black transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                홈으로
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Write Form */}
      <div className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl leading-[1.15] tracking-tight text-black mb-12">
            게시글 작성
          </h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="category" className="block text-sm font-medium text-black/70">
                분류
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border border-black/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
              >
                <option value="공지">공지</option>
                <option value="이벤트">이벤트</option>
                <option value="소식">소식</option>
                <option value="안내">안내</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="title" className="block text-sm font-medium text-black/70">
                제목
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 border border-black/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
                placeholder="게시글 제목을 입력하세요"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-black/70">
                내용
              </label>
              <div className="quill-wrapper border border-black/10 rounded-lg overflow-hidden">
                <ReactQuill
                  ref={quillRef}
                  theme="snow"
                  value={content}
                  onChange={setContent}
                  modules={modules}
                  formats={formats}
                  placeholder="게시글 내용을 입력하세요..."
                  className="min-h-[400px]"
                />
              </div>
              <p className="text-xs text-black/40 mt-2">
                툴바의 이미지 아이콘을 클릭하여 이미지를 업로드할 수 있습니다.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-black text-white px-6 py-4 rounded-full hover:bg-black/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '작성 중...' : '게시글 작성'}
              </button>
              <Link
                to="/"
                className="px-6 py-4 border border-black/20 text-black rounded-full hover:bg-gray-50 transition-colors text-center"
              >
                취소
              </Link>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .quill-wrapper .ql-container {
          min-height: 400px;
          font-family: inherit;
          font-size: 16px;
        }
        .quill-wrapper .ql-editor {
          min-height: 400px;
        }
        .quill-wrapper .ql-editor p {
          color: rgba(0, 0, 0, 0.7);
          line-height: 1.75;
        }
        .quill-wrapper .ql-editor img {
          max-width: 100%;
          border-radius: 1rem;
          margin: 2rem 0;
        }
      `}</style>
    </div>
  );
}
