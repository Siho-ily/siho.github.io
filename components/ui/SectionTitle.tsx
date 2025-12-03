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
        <span
            className={`inline-block mb-4 p-2 text-3xl font-bold  rounded-xl bg-white text-gray-900 dark:text-gray-100${className}`}>
            {children}
        </span>
    );
}
