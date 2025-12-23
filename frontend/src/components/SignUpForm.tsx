import Github from "../assets/icons/github.svg?react";

export default function SignUpForm() {
  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="w-112.5 max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8 text-white">
        <h2 className="text-center text-sm text-white/70 mb-4">
          Register with
        </h2>
        <div className="flex justify-center">
          <div
            className="bg-white/5
    text-white
    placeholder-white/50

    border-2 border-white/20
    backdrop-blur-md

    shadow-[0_0_20px_rgba(99,102,241,0.25)] p-5.5 rounded-[20px] w-18.75 h-18.75
    hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]

    hover:outline-none
    hover:border-indigo-400
    transition-all duration-300 cursor-pointer focus:ring
    "
          >
            <Github className="fill-white" />
          </div>
        </div>
        <div className="flex justify-center gap-4 mb-6"></div>

        <div className="text-center text-white/40 text-sm mb-6">or</div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your full name"
            id="email"
            className="
                px-6 py-4
                w-full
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

    transition-all duration-300"
          />
          <input
            type="email"
            placeholder="Your e-mail address"
            id="email"
            className="
                px-6 py-4
                w-full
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

    transition-all duration-300"
          />
          <input
            type="password"
            placeholder="Your password"
            id="password"
            className="w-full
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

    transition-all duration-300"
          />
        </div>

        {/* Button */}
        <button className="mt-6 w-full rounded-lg bg-blue-600 hover:bg-blue-500 transition py-3 font-semibold">
          SIGN UP
        </button>

        {/* Footer */}
        <p className="mt-4 text-center text-sm text-white/50">
          Already have an account?{" "}
          <span className="text-white font-bold hover:underline cursor-pointer">
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
}
