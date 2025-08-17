import React from "react";
import lungs from "../../assets/project-icon.png";
import UserButton from "../components/buttons/userButton";
import LoginForm from "../components/forms/LoginForm";

export default function login() {
  return (
    <div>
      <div
        style={{
          backgroundImage: "url(/src/assets/login-bg.jpg)",
          height: "100vh",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="lg:w-full lg:h-screen bg-[#74B4DA]/50 p-5 ">
          <div className="flex flex-col lg:w-full lg:h-full rounded-xl items-center justify-center bg-[#10367D]/70">
            <div className="bg-white rounded-full p-1">
              <img src={lungs} alt="" className="size-16" />
            </div>
            <div className="text-center text-white lg:w-[32rem]">
              <span className="text-xl">Welcome! </span>
              <span className="text-xl font-semibold">TB Sentinel</span>
              <p className="text-sm">
                A digital sentinel for tuberculosis control — continuously
                monitoring community health, predicting outbreaks, and
                empowering timely action through intelligent analytics.
              </p>
            </div>
            <UserButton />
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
