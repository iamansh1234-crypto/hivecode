// import Link from 'next/link';

// export default function HomePage() {
//     return (
//         <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white px-6">
//             <header className="mb-16 text-center max-w-lg">
//                 <h1 className="text-5xl font-extrabold mb-4 tracking-wide">Rockfall Predictor</h1>
//                 <p className="text-lg text-gray-300">
//                     Predict rockfall risks with advanced AI insights to keep you safe and informed.
//                 </p>
//             </header>

//             <main className="flex flex-col space-y-6 w-full max-w-md">
//                 {/* Add an illustrative SVG or image here if desired */}
//                 <div className="bg-gray-700 rounded-xl p-8 shadow-lg text-center">
//                     <p className="mb-6">
//                         Access real-time forecasts and alerts by signing in or creating an account.
//                     </p>
//                     <div className="flex justify-center space-x-4">
//                         <Link href="src/app/sign-in/page.tsx
// " className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition">
//                             Sign In
//                         </Link>
//                         <Link href="/sign-up" className="px-6 py-3 rounded-lg border border-blue-600 hover:bg-blue-600 hover:text-white transition">
//                             Sign Up
//                         </Link>
//                     </div>
//                 </div>
//             </main>

//             <footer className="mt-20 text-center text-gray-500 text-sm">
//                 &copy; 2025 Rockfall Predictor. All rights reserved.
//             </footer>
//         </div>
//     );
// }
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#151a2b] via-[#243454] to-[#2d365c] px-6 relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute -top-24 -left-32 w-80 h-80 rounded-full bg-blue-800 opacity-30 blur-2xl" />
      <div className="absolute -bottom-20 -right-24 w-96 h-72 rounded-full bg-cyan-400 opacity-20 blur-2xl" />

      {/* Logo or rockfall themed icon */}
      <div className="mb-6 z-10">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="30" fill="url(#rock)" />
          <path d="M12 45L32 25L48 40L37 18L20 32Z" fill="#fff" opacity=".9"/>
          <defs>
            <radialGradient id="rock" cx="0" cy="0" r="1" gradientTransform="translate(30 30) scale(30)">
              <stop stopColor="#2ed1e7"/>
              <stop offset="1" stopColor="#243454"/>
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Main heading and subheading */}
      <header className="text-center mb-10 z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-wide drop-shadow-lg">
          AI Based
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-gray-200 max-w-xl mx-auto font-medium">
       Rockfall Prediction and Alert System for Open-Pit Mines
        </p>
      </header>

      {/* Glassmorphism card for call to action */}
      <main className="w-full max-w-lg z-10">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 shadow-xl flex flex-col items-center border border-white/20">
          <p className="text-lg text-gray-100 mb-8 text-center">
            Get instant forecasts, alerts, and analysis.<br/>
            Start by creating an account or sign in.
          </p>
          <div className="flex space-x-6">
            <Link
              href="/sign-in"
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 text-white text-lg font-bold shadow-lg hover:scale-105 transition scale-100"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="px-7 py-3 rounded-xl border-2 border-cyan-300 text-cyan-200 text-lg font-bold bg-white/5 hover:bg-cyan-900/20 hover:text-white transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 mb-2 text-gray-500 text-sm z-10">
        &copy; 2025 Rockfall Predictor. All rights reserved.
      </footer>
    </div>
  );
}
