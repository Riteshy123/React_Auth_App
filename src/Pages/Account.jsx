export default function Account() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Account Settings</h2>
      <div className="flex items-center gap-4 bg-gray-100 p-4 rounded-lg">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-16 h-16 rounded-full"
        />
        <div>
          <h3 className="font-bold">Marry Doe</h3>
          <p className="text-gray-500">marry@gmail.com</p>
        </div>
      </div>

      <p className="mt-6 text-gray-600">
        Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam
        nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
      </p>
    </div>
  );
}
