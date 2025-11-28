/**
 * ActivitySection 컴포넌트
 *
 * About 섹션의 활동 이력을 표시합니다.
 */

export function ActivitySection() {
    return (
        <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                <span className="border-b-2 border-sky-400 dark:border-gray-400 pb-1">
                    Activity
                </span>
            </h3>
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                            Software Engineer
                        </h4>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            2023.03 - Present
                        </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Tech Company Inc.</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                        웹 애플리케이션 개발 및 유지보수
                    </p>
                </div>
                <div>
                    <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                            Junior Developer
                        </h4>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            2021.06 - 2023.02
                        </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Startup Co.</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                        프론트엔드 개발 및 UI/UX 구현
                    </p>
                </div>
            </div>
        </div>
    );
}
