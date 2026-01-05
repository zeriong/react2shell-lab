export default function Home() {
  async function testAction() {
    "use server";
    console.log("Server Action Triggered");
  }

  return (
    <div className="flex flex-col items-center justify-center bg-gray-200 w-full h-screen">
      <form
        action={testAction}
        className="flex flex-col items-center justify-center bg-white p-4 rounded-md gap-6"
      >
        <h1 className="text-2xl font-bold">안녕하세요~ 폼입니다~~~~</h1>

        <p className="text-gray-500">
          <span className="font-bold">주의사항:</span> 이 폼은 장식용 폼입니다.
        </p>

        <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">
          장식용 action 버튼
        </button>
      </form>
    </div>
  );
}
