/**
 * SkillTag 컴포넌트
 *
 * 스킬, 태그, 카테고리 등에 사용되는 배지 컴포넌트입니다.
 */

type SkillTagProps = {
    children: React.ReactNode;
    variant?: 'default' | 'category'; // 스타일 변형
    size?: 'sm' | 'md'; // 크기
};

export function SkillTag({ children, variant = 'default', size = 'md' }: SkillTagProps) {
    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-3 py-1'
    };

    const variantClasses = {
        default: 'bg-sky-100 dark:bg-gray-700 text-sky-700 dark:text-gray-300',
        category: 'bg-sky-100 dark:bg-gray-700 text-sky-700 dark:text-gray-300'
    };

    return (
        <span
            className={`${sizeClasses[size]} ${variantClasses[variant]} rounded-full inline-block`}>
            {children}
        </span>
    );
}
