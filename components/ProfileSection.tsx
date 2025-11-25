/**
 * ProfileSection 컴포넌트
 *
 * About 섹션의 프로필 정보를 표시합니다.
 */

import Image from 'next/image';

export function ProfileSection() {
    return (
        <div className="flex flex-col items-center">
            <Image
                src="/img/test-img.jpg"
                alt="Profile Image"
                width={200}
                height={200}
                className="rounded-full object-cover w-[200px] h-[200px] mb-4"
            />
            <div className="space-y-2 w-full max-w-[240px]">
                <div className="flex justify-between">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Name</span>
                    <span className="text-gray-600 dark:text-gray-400">Siho</span>
                </div>
                <div className="flex justify-between">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Nickname</span>
                    <span className="text-gray-600 dark:text-gray-400">Siho-ily</span>
                </div>
                <div className="flex justify-between">
                    <span className="font-medium text-gray-700 dark:text-gray-300">DOB</span>
                    <span className="text-gray-600 dark:text-gray-400">2000-11-01</span>
                </div>
                <div className="flex justify-between">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Email</span>
                    <span className="text-gray-600 dark:text-gray-400">dolphin@kakao.com</span>
                </div>
            </div>
            <div className="mt-4 italic text-gray-500 dark:text-gray-500 text-sm text-center">
                &quot;지식에 만족하지 마라. 활용에 집중하라.&quot;
            </div>
        </div>
    );
}
