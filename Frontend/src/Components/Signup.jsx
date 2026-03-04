import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";


function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };

    try {
      const res = await axios.post(
        "http://localhost:4001/user/signup",
        userInfo
      );
      toast.success("Signup Successfully");
      localStorage.setItem("Users", JSON.stringify(res.data.user));
      navigate("/", { replace: true });

    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white w-[400px] p-6 rounded-lg shadow-lg">

        <h3 className="text-2xl font-bold text-center mb-4">Signup</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="block mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-3 py-2 border rounded-md"
              {...register("fullname", { required: true })}
            />
            {errors.fullname && (
              <p className="text-red-500 text-sm">Full name is required</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">Email is required</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">Password is required</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 rounded-md hover:bg-orange-700 duration-200"
          >
            Signup
          </button>
        </form>

        {/* Login Redirect */}
        <p className="text-center mt-4">
          Already have an account?{" "}
            <Link to="/login" className="text-blue-500 underline">
            Login
          </Link>{" "}
        </p>

      </div>
    </div>
  );
}

export default Signup;







// import React from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Login from "./Login";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import toast from "react-hot-toast";

// function Signup() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const from = location.state?.from?.pathname || "/";
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const onSubmit = async (data) => {
//     const userInfo = {
//       fullname: data.fullname,
//       email: data.email,
//       password: data.password,
//     };
//     await axios
//       .post("http://localhost:4001/user/signup", userInfo)
//       .then((res) => {
//         console.log(res.data);
//         if (res.data) {
//           toast.success("Signup Successfully");
//           navigate(from, { replace: true });
//         }
//         localStorage.setItem("Users", JSON.stringify(res.data.user));
//       })
//       .catch((err) => {
//         if (err.response) {
//           console.log(err);
//           toast.error("Error: " + err.response.data.message);
//         }
//       });
//   };
//   return (
//     <>
//       <div className="flex h-screen items-center justify-center">
//         <div className=" w-[600px] ">
//           <div className="modal-box">
//             <form onSubmit={handleSubmit(onSubmit)} method="dialog">
//               {/* if there is a button in form, it will close the modal */}
//               <Link
//                 to="/"
//                 className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
//               >
//                 ✕
//               </Link>

//               <h3 className="font-bold text-lg">Signup</h3>
//               <div className="mt-4 space-y-2">
//                 <span>Name</span>
//                 <br />
//                 <input
//                   type="text"
//                   placeholder="Enter your fullname"
//                   className="w-80 px-3 py-1 border rounded-md outline-none"
//                   {...register("fullname", { required: true })}
//                 />
//                 <br />
//                 {errors.fullname && (
//                   <span className="text-sm text-red-500">
//                     This field is required
//                   </span>
//                 )}
//               </div>

//               {/* Email */}
//               <div className="mt-4 space-y-2">
//                 <span>Email</span>
//                 <br />
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   className="w-80 px-3 py-1 border rounded-md outline-none"
//                   {...register("email", { required: true })}
//                 />
//                 <br />
//                 {errors.email && (
//                   <span className="text-sm text-red-500">
//                     This field is required
//                   </span>
//                 )}
//               </div>

//               {/* Password */}
//               <div className="mt-4 space-y-2">
//                 <span>Password</span>
//                 <br />
//                 <input
//                   type="text"
//                   placeholder="Enter your password"
//                   className="w-80 px-3 py-1 border rounded-md outline-none"
//                   {...register("password", { required: true })}
//                 />
//                 <br />
//                 {errors.password && (
//                   <span className="text-sm text-red-500">
//                     This field is required
//                   </span>
//                 )}
//               </div>

//               {/* Button */}
//               <div className="flex justify-around mt-4">

//                 <button className="bg-orange-600 text-white rounded-md px-3 py-1 hover:bg-orange-800 duration-200">
//                   Signup
//                 </button>

//                 <p className="text-xl">
//                   Have account?{" "}
//                   <button
//                     className="underline text-blue-500 cursor-pointer"
//                     onClick={() =>
//                       document.getElementById("my_modal_3").showModal()
//                     }>
//                     Login
//                   </button>{" "}
//                   <Login />
//                 </p>
//               </div>

//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Signup;
