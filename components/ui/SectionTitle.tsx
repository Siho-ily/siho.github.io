/**
 * SectionTitle 컴포넌트
 *
 * 페이지 섹션의 제목을 일관된 스타일로 표시합니다.
 */

type SectionTitleProps = {
    children: React.ReactNode;
    className?: string; // 추가 스타일링용
};

export function SectionTitle({ children, className = '' }: SectionTitleProps) {
    return (
        <h2 className={`text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 ${className}`}>
            {children}
        </h2>
    );
}
