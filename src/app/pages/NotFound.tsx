import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center space-y-8">
        <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl text-black/20">
          404
        </h1>
        <p className="text-xl text-black/60">
          페이지를 찾을 수 없습니다
        </p>
        <Link
          to="/"
          className="inline-block bg-black text-white px-8 py-4 rounded-full hover:bg-black/80 transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
