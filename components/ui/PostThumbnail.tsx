/**
 * 포스트 썸네일 컴포넌트
 *
 * 포스트 상세 페이지에서 상단 썸네일 이미지를 표시합니다.
 * Next.js Image 컴포넌트를 사용하여 최적화된 이미지를 제공합니다.
 */

// Next.js의 최적화된 이미지 컴포넌트
import Image from 'next/image';

// Props 타입 정의
type PostThumbnailProps = {
    src: string; // 이미지 경로
    alt: string; // 대체 텍스트 (접근성용, 이미지 로딩 실패 시 표시)
};

/**
 * 포스트 썸네일 이미지 렌더링
 *
 * @param src - 이미지 URL 또는 경로
 * @param alt - 이미지 설명 (접근성 향상)
 */
export function PostThumbnail({ src, alt }: PostThumbnailProps) {
    return (
        <div className="mb-8">
            {/* Next.js Image 컴포넌트 */}
            {/* 자동으로 이미지를 최적화하고 WebP 등으로 변환 */}
            {/* lazy loading: 스크롤될 때까지 로딩 지연 */}
            <Image
                src={src}
                alt={alt}
                width={800} // 원본 이미지 너비
                height={600} // 원본 이미지 높이
                className="w-full rounded-lg shadow-md" // 실제 표시 스타일
            />
        </div>
    );
}
