"use client";

import { useState } from "react";
import { toast } from "sonner";

function Newsletter () {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (event) => {
    event.preventDefault();

        setIsLoading(true);

        try{
            const response = await fetch("/api/newsletter", {
                method : "POST",
                headers : {
                    "Content-Type": "application/json", 
                },
                body: JSON.stringify({email}),
            });
            const data = await response.json(); 

            if(!response.ok) {
                toast.error(data.message);
                return;
            }

            toast.success(data.message);
            setEmail("");
        } catch (error) {
            console.error("Newsletter Error:", error);
            toast.error("Something went wrong. Please try again.");
        }
        finally{
            setIsLoading(false);
            console.log("Loading is Finished!, Enjoy");
        }
};

    return (
        <div>  {/* main div of newsletter */}
            
            <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-[#85838A] outline-none focus:border-[#FEE847]"
            />
        <button type="submit"
        className="mt-4 bg-[#FEE847] text-[#17151A] font-semibold text-sm px-5 py-3 rounded-lg hover:bg-[#8D68F3] transition-colors"
        disabled={isLoading}
        aria-busy={isLoading}>
           {isLoading ? "Sending..." : "Subscribe"}
        </button>
    </form>
        </div>
    );
}
export default Newsletter;