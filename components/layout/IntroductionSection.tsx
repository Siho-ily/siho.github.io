/**
 * IntroductionSection 컴포넌트
 *
 * About 섹션의 자기소개 부분을 담당합니다.
 */

export function IntroductionSection() {
    return (
        <>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                <span className="border-b-2 border-sky-400 dark:border-gray-400 pb-1">
                    Introduction
                </span>
                <p className="mt-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    저는 게임에 스스로 제작한 모드를 만들던 시절부터 개발에 흥미를 느꼈으며, 현재는
                    사용자 친화적인 반응형 웹 애플리케이션 개발과 다양한 기술에 열정을 가지게
                    되었습니다.
                </p>
                <p className="mt-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    새로운 기술을 배우고 활용하는 것을 즐기며, 사용자 경험을 향상시키기 위해
                    고민하며 최선을 다하고 있습니다. 지속적인 학습과 실제 적용을 통해 기술을
                    깊이있게 이해하고자 노력하고 있습니다.
                </p>
            </h3>
        </>
    );
}
