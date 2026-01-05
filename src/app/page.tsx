import ConsoleAttackCopyButton from "@/components/ConsoleAttackCopyButton";

export default function Home() {
  async function testAction() {
    "use server";
    console.log("Server Action Triggered");
  }

  return (
    <div className="flex flex-col gap-6 items-center justify-center bg-gray-200 p-10">
      <div className="text-gray-500 text-xl p-10 bg-white rounded-xl">
        <p className="font-bold">* 확인 방법</p>
        <p>
          npm run dev를 실행 후 터미널에서
          <br />
          action 트리거와 console 공격 코드를 주입 후 오염된 내용을 확인할 수
          있습니다.
        </p>
      </div>
      <form
        action={testAction}
        className="flex flex-col items-center justify-center bg-white p-4 rounded-md gap-6"
      >
        <h1 className="text-2xl font-bold">action 트리거 확인 버튼</h1>

        <p className="text-gray-500">
          <span className="font-bold">주의사항:</span> 이 폼은 장식용
          폼입입니다.
          <br />
          단순히 트리거 console.log만을 출력합니다.
        </p>

        <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">
          장식용 action 버튼
        </button>
      </form>
      <ConsoleAttackCopyButton />
    </div>
  );
}
