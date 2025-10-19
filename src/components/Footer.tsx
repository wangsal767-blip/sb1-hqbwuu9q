export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} Wangsa Suzuki Pusat. All rights reserved.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/12/Suzuki_logo_2.svg"
              alt="Suzuki"
              className="h-6 w-auto opacity-75"
            />
            <span className="text-gray-400">PT Buana Indomobil Trada</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
