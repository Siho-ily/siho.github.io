/**
 * 포스트 미디어 파일 제공 API
 *
 * Next.js API Route: /api/posts-media/[...path]
 * posts 폴더 안의 이미지, 문서 등을 브라우저에 제공합니다.
 *
 * 예시 URL:
 * /api/posts-media/2025-11/my-post/image.png
 * → posts/2025-11/my-post/image.png 파일 제공
 */

// Next.js 서버 관련 타입
import { NextRequest, NextResponse } from 'next/server';
// Node.js 파일 시스템 (파일 읽기)
import fs from 'fs';
// 경로 처리
import path from 'path';

/**
 * MIME 타입 매핑 테이블
 *
 * MIME Type이란?
 * - 파일의 종류를 브라우저에 알려주는 문자열
 * - 예: "image/png" → 브라우저가 이미지로 표시
 * - 예: "application/pdf" → 브라우저가 PDF 뷰어로 열거나 다운로드
 *
 * Record<string, string>:
 * - 키-값 쌍을 저장하는 객체 타입
 * - 키: 파일 확장자 (예: ".jpg")
 * - 값: MIME 타입 (예: "image/jpeg")
 */
const MIME_TYPES: Record<string, string> = {
    // 이미지 파일들
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    // 문서 파일들
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.xls': 'application/vnd.ms-excel',
    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    '.ppt': 'application/vnd.ms-powerpoint',
    '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    // 텍스트 파일들
    '.txt': 'text/plain',
    '.csv': 'text/csv',
    '.html': 'text/html',
    '.htm': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.xml': 'application/xml',
    '.md': 'text/markdown',
    // 압축 파일들
    '.zip': 'application/zip',
    '.rar': 'application/x-rar-compressed',
    '.7z': 'application/x-7z-compressed',
    '.tar': 'application/x-tar',
    '.gz': 'application/gzip',
    // 미디어 파일들
    '.mp3': 'audio/mpeg',
    '.mp4': 'video/mp4',
    '.wav': 'audio/wav',
    '.avi': 'video/x-msvideo'
};

// 알 수 없는 파일 타입의 기본 MIME 타입
// "application/octet-stream": 브라우저에게 "이건 바이너리 파일이야, 다운로드해" 라고 알림
const DEFAULT_MIME_TYPE = 'application/octet-stream';

// 캐시 설정
// "public": 어디서든 캐시 가능
// "max-age=31536000": 1년 동안 캐시 유지 (초 단위)
// "immutable": 파일이 절대 변경되지 않음 (캐시 재검증 불필요)
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

/**
 * 파일 경로에서 Content-Type 헤더 값 추출
 *
 * @param filePath - 파일 전체 경로
 * @returns MIME 타입 문자열
 *
 * @example
 * getContentType("/path/to/image.png") → "image/png"
 * getContentType("/path/to/unknown.xyz") → "application/octet-stream"
 */
function getContentType(filePath: string): string {
    // 파일 확장자 추출 (예: ".png")
    const ext = path.extname(filePath).toLowerCase();

    // MIME_TYPES 테이블에서 찾기, 없으면 기본값 사용
    // || 연산자: 왼쪽이 falsy면 오른쪽 값 사용
    return MIME_TYPES[ext] || DEFAULT_MIME_TYPE;
}

/**
 * 파일이 존재하고 접근 가능한지 확인
 *
 * @param filePath - 확인할 파일 경로
 * @returns 파일이 존재하고 일반 파일이면 true
 */
function isFileAccessible(filePath: string): boolean {
    // fs.existsSync: 파일/폴더가 존재하는지 확인
    // fs.statSync().isFile(): 일반 파일인지 확인 (폴더가 아닌)
    // &&: 둘 다 true여야 true 반환
    return fs.existsSync(filePath) && fs.statSync(filePath).isFile();
}

/**
 * GET 요청 핸들러
 *
 * Next.js API Route의 핵심 함수입니다.
 * 브라우저에서 /api/posts-media/... 로 요청하면 이 함수가 실행됩니다.
 *
 * @param request - HTTP 요청 객체 (여기서는 사용 안 함)
 * @param params - URL 경로 파라미터
 * @returns NextResponse - HTTP 응답 (파일 내용 또는 404 에러)
 *
 * @example
 * URL: /api/posts-media/2025-11/my-post/image.png
 * → params.path = ["2025-11", "my-post", "image.png"]
 * → 파일 경로: posts/2025-11/my-post/image.png
 */
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ path: string[] }> }
) {
    // params는 Promise이므로 await로 기다림
    // pathSegments: URL의 [...path] 부분이 배열로 들어옴
    // 예: ["2025-11", "my-post", "image.png"]
    const { path: pathSegments } = await params;

    // 전체 파일 경로 조합
    // process.cwd(): 프로젝트 루트 경로
    // ...pathSegments: 배열을 펼쳐서 각각 인자로 전달
    // 결과: c:/project/posts/2025-11/my-post/image.png
    const filePath = path.join(process.cwd(), 'posts', ...pathSegments);

    // 파일이 없거나 접근 불가능하면 404 에러 반환
    if (!isFileAccessible(filePath)) {
        return new NextResponse('Not Found', { status: 404 });
    }

    // 파일 내용을 Buffer(바이너리)로 읽기
    const file = fs.readFileSync(filePath);

    // 파일 확장자에 맞는 MIME 타입 가져오기
    const contentType = getContentType(filePath);

    // HTTP 응답 생성
    return new NextResponse(file, {
        headers: {
            // Content-Type: 브라우저에게 파일 종류 알림
            'Content-Type': contentType,
            // Cache-Control: 브라우저가 파일을 캐시하도록 설정
            'Cache-Control': CACHE_CONTROL
        }
    });
}
