import { Switch } from "../components/Switch";

export default function Login() {
  return (
    <>
      <div className="min-h-screen w-screen flex items-center justify-center">
        <div className="w-1/2 flex justify-center items-center bg-center bg-cover bg-[url('/src/assets/images/backgrounds/login.jpg')] h-screen relative">
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background: "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.55))",
            }}
          />
          <div>
            <h1 className="text-3xl text-center font-bold text-white relative z-20">
              Salus
            </h1>
            <h2 className="text-xl text-center font-bold text-white relative z-20 brightness-80">
              One platform. Full application security visibility.
            </h2>
          </div>
        </div>
        <div
          className="w-1/2 flex justify-center items-center h-screen"
          style={{
            background:
              "linear-gradient(135deg, #0F123B 0%, #090D2E 50%, #020515 100%)",
          }}
        >
          <form className="p-6 rounded-lg">
            <div className="mb-4">
              <h2 className="text-white font-bold text-[30px]">
                Nice to see you!
              </h2>
              <p className="text-[14px] text-gray-400 mb-5.5">
                Enter your email and password to sign in
              </p>
              <label htmlFor="email" className="block text-white">
                Email
              </label>
              <input
                type="email"
                placeholder="Your e-mail address"
                id="email"
                className="
                px-6 py-4
                w-87.5
                rounded-full
                mt-2

    bg-white/5
    text-white
    placeholder-white/50

    border-2 border-white/20
    backdrop-blur-md

    shadow-[0_0_20px_rgba(99,102,241,0.25)]
    focus:shadow-[0_0_30px_rgba(99,102,241,0.5)]

    focus:outline-none
    focus:border-indigo-400

    transition-all duration-300 focus:ring"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="block text-white">
                Password
              </label>
              <input
                type="password"
                placeholder="Your password"
                id="password"
                className="w-87.5
                mt-2
                px-6 py-4
                rounded-full

    bg-white/5
    text-white
    placeholder-white/50

    border-2 border-white/20
    backdrop-blur-md

    shadow-[0_0_20px_rgba(99,102,241,0.25)]
    focus:shadow-[0_0_30px_rgba(99,102,241,0.5)]

    focus:outline-none
    focus:border-indigo-400

    transition-all duration-300 focus:ring"
              />
            </div>
            <div className="flex items-center gap-2.5 mb-9 mt-6">
              <Switch />
              <span className="text-white font-bold text-[12px]">
                Remember me
              </span>
            </div>
            <button
              type="submit"
              className="w-full mb-5.5 transition bg-blue-500 text-white font-bold py-2 rounded-xl hover:bg-blue-600"
            >
              SIGN IN
            </button>
            <h2 className="text-center text-gray-400">
              Don't have an account?{" "}
              <a href="#" className="text-white transition hover:underline">
                Sign up
              </a>
            </h2>
          </form>
        </div>
      </div>
    </>
  );
}
