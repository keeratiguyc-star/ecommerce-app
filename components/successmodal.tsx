export default function SuccessModal({
  message,
}: {
  message: string;
}) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 shadow-xl text-center animate-scaleIn">
        <h2 className="text-2xl font-bold text-green-600 mb-2">
          สำเร็จ 🎉
        </h2>
        <p className="text-gray-700">{message}</p>
      </div>
    </div>
  );
}
