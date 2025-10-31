import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { FaUserCircle, FaLock, FaSignOutAlt } from "react-icons/fa";

const Settings = () => {
    const { user, updateProfile, logout } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [bio, setBio] = useState("");
    const [theme, setTheme] = useState("Dark");

    useEffect(() => {
        if (user) {
            setName(user.displayName || "");
            setEmail(user.email || "");
            setUsername(user.username || "");
            setBio(user.bio || "");
            setTheme(user.theme || "Dark");
        }
    }, [user]);

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            await updateProfile({
                displayName: name,
                email,
                username,
                bio,
                theme,
            });
            Swal.fire({
                icon: "success",
                title: "Profile Updated!",
                text: "Your settings have been saved successfully.",
                timer: 1500,
                showConfirmButton: false,
            });
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Error!",
                text: err.message,
            });
        }
    };

    const handleLogout = async () => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to logout from your account?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, logout",
            cancelButtonText: "Cancel",
        }).then(async (result) => {
            if (result.isConfirmed) {
                await logout();
                navigate("/login");
            }
        });
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-[#070a0a] text-[#e1ebea] px-6 md:px-12">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold text-[#a3c2c2]">Settings</h1>
                <button
                    onClick={handleLogout}
                    className="bg-[#a3c2c2] text-[#070a0a] px-5 py-2 rounded-xl font-semibold hover:bg-red-700 hover:text-white transition-all duration-300 flex items-center gap-2"
                >
                    <FaSignOutAlt /> Logout
                </button>

            </div>

            {/* Profile Info */}
            <div className="bg-[#435064] rounded-xl p-6 mb-8 shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-[#a3c2c2] flex items-center gap-2">
                    <FaUserCircle /> Profile Information
                </h2>
                <div className="flex flex-col md:flex-row gap-6 items-center">
                    <img
                        src={user.photoURL || "https://i.pravatar.cc/150"}
                        alt="User Avatar"
                        className="w-32 h-32 rounded-full border-4 border-[#727ba1]"
                    />
                    <div className="flex-1 space-y-2">
                        <p>
                            <span className="font-semibold">Name:</span> {name}
                        </p>
                        <p>
                            <span className="font-semibold">Email:</span> {email}
                        </p>
                        <p>
                            <span className="font-semibold">Joined:</span> {user.metadata?.creationTime || "N/A"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Account Settings Form */}
            <form
                className="bg-[#435064] rounded-xl p-6 mb-8 shadow-md space-y-6"
                onSubmit={handleSave}
            >
                <h2 className="text-2xl font-semibold mb-4 text-[#a3c2c2] flex items-center gap-2">
                    <FaLock /> Account Settings
                </h2>

                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 flex flex-col gap-2">
                        <label>Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="p-3 rounded-md text-[#070a0a]"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="p-3 rounded-md text-[#070a0a]"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-[#727ba1] px-6 py-3 rounded-md hover:bg-[#a3c2c2] transition"
                >
                    Save Changes
                </button>
            </form>
        </div>
    );
};

export default Settings;
