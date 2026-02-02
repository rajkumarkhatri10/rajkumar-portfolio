"use client"

export default function Button({
    children,
    type = "button",
    onClick,
    variant
}: {
    children: React.ReactNode;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    variant: "primary" | "secondary" | "danger";
}) {

    const base =
        "px-4 py-2 rounded-md font-medium transition focus:outline-none";

    const variants = {
        primary: "bg-black text-white hover:bg-gray-800",
        secondary: "bg-gray-200 text-black hover:bg-gray-300",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };
    return (
        <button
            type={type}
            onClick={onClick}
            className={`${base} ${variants[variant]}`}
        >
            {children}
        </button>
    )
}