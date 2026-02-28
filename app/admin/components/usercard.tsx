type User = {
  id: string;
  username : string;
  email: string;
  full_name: string;
  role: string;
};

export default function UserCard({
  user,
  onClick,
}: {
  user: User;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl border bg-white p-4 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-gray-800">{user.username}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium
          ${
            user.role === "admin"
              ? "bg-red-100 text-red-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {user.role}
        </span>
      </div>
    </div>
  );
}
