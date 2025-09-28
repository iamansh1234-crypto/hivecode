import { SignIn } from "@clerk/nextjs";
import React from "react";

const Signin = ()=>{
    return (
        <div 
            className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/loginpage.png')", // Path to your image in public folder
                backgroundColor: "#1a1a1a" // Fallback color if image doesn't load
            }}
        >
            <SignIn />
        </div>
    )
}

export default Signin ;