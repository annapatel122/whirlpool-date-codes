// "use client";
// import { useState } from "react";
// import './globals.css';

// export default function Home() {
//   const [serial, setSerial] = useState<string>("");
//   const [result, setResult] = useState<string>("");
//   const [loading, setLoading] = useState<boolean>(false);

//   async function handleSubmit(e: React.FormEvent) {
//   e.preventDefault();
//   setLoading(true);
//   setResult("");
//   try {
//     const res = await fetch(`/api/decode?serial=${encodeURIComponent(serial)}`);
//     const text = await res.text(); // read raw text first
//     let data;
//     try {
//       data = JSON.parse(text);
//     } catch {
//       data = { error: "Invalid response from server" };
//     }
//     if (data.error) setResult(`❌ ${data.error}`);
//     else setResult(`✅ ${data.message}`);
//   } catch (err) {
//     setResult(`❌ ${err}`);
//   } finally {
//     setLoading(false);
//   }
// }


//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900 px-4">
//       <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-6 text-center">
//         <h1 className="text-2xl font-semibold mb-2 text-[#0078D7]">Appliance Date Decoder</h1>
//         <p className="text-sm text-gray-500 mb-6">For Whirlpool serial numbers only</p>

//         <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
//           <input
//             value={serial}
//             onChange={(e) => setSerial(e.target.value)}
//             placeholder="Enter serial number"
//             className="flex-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-[#0078D7] text-white rounded-lg px-4 py-2 hover:bg-[#005EA6] disabled:opacity-50"
//           >
//             {loading ? "Decoding..." : "Decode"}
//           </button>
//         </form>

//         {result && (
//           <div className="mt-6 text-lg font-medium">
//             {result}
//           </div>
//         )}
//       </div>

//       <footer className="mt-8 text-sm text-gray-400">
//         © {new Date().getFullYear()} Appliance Date Decoder
//       </footer>
//     </main>
//   );
// }

"use client";
import { useState } from "react";
import "./globals.css";

export default function Home() {
  const [serial, setSerial] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setIsError(false);

    try {
      const res = await fetch(`/api/decode?serial=${encodeURIComponent(serial)}`);
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: "Invalid response from server" };
      }

      if (data.error) {
        setIsError(true);
        setResult(`❌ ${data.error}`);
      } else {
        setIsError(false);
        setResult(`✅ ${data.message}`);
      }
    } catch (err) {
      setIsError(true);
      setResult(`❌ ${err}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 text-center">
        <h1 className="text-2xl font-bold mb-2 text-accent">Appliance Date Decoder</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">For Whirlpool serial numbers only</p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            placeholder="Enter serial number"
            className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-accent dark:bg-gray-700 dark:text-gray-100"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-accent text-white rounded-lg px-4 py-2 hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Decoding..." : "Decode"}
          </button>
        </form>

        {result && (
          <div
            className={`mt-6 text-lg font-medium p-3 rounded-lg ${
              isError ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
            }`}
          >
            {result}
          </div>
        )}
      </div>

      <footer className="mt-8 text-sm text-gray-400 dark:text-gray-500">
        © {new Date().getFullYear()} Appliance Date Decoder
      </footer>
    </main>
  );
}
