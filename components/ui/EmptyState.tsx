/**
 * EmptyState 컴포넌트
 *
 * 데이터가 없을 때 표시하는 빈 상태 UI입니다.
 */

type EmptyStateProps = {
    message: string;
    variant?: 'default' | 'dashed'; // 스타일 변형
};

export function EmptyState({ message, variant = 'default' }: EmptyStateProps) {
    const variantClasses = {
        default:
            'bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700',
        dashed: 'bg-gray-800 rounded-xl border-2 border-dashed border-gray-700'
    };

    return (
        <div
            className={`${variantClasses[variant]} p-6 flex items-center justify-center col-span-full`}>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{message}</p>
        </div>
    );
}
