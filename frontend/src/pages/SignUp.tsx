import SignUpForm from "../components/SignUpForm";

export default function SignUp() {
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
          <SignUpForm />
        </div>
      </div>
    </>
  );
}
