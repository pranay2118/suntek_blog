import { useForm } from "react-hook-form";
import axios from 'axios'
import {useEffect, useState} from 'react'
//mport { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Register() {
  const [preview, setPreview] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error ,setError]=useState(null);



async function onSubmit(obj) {
  setLoading(true);
  // Create form data object
  const formData = new FormData();
  //get user object
  let { role, profileImageUrl, ...userObj } = obj;
  //add all fields except profileImage to FormData object
  Object.keys(userObj).forEach((key) => {
    formData.append(key, userObj[key]);
  });
  // add profileImage to Formdata object
  formData.append("profileImageUrl", profileImageUrl[0]);

  try {
    // let { role, profileImageUrl, ...user } = obj;
    console.log(role, userObj,"hello");

    if (role == "User") {
      let res = await axios.post(
        "http://localhost:3000/users-api/users",
        formData,
      );

      console.log(res.data);

      if (res.status === 201) {
        navigate("/login");
      }
    }

    if (role === "Author") {
      let res = await axios.post(
        "http://localhost:3000/authors-api/users",
        formData,
      );

      console.log(res.data);

      if (res.status === 201) {
        navigate("/login");
      }
      console.log("Author registration");
    }
  } catch (err) {
    setError(err.message?.data?.message || "Registration failed");
  } finally {
    setLoading(false);
  }
}
 useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);
      // Revoke the preview URL when the component unmounts or when a new file is selected

if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100"> 
      <div className="bg-white shadow-lg rounded-lg p-8">                                 
        <h2 className="text-2xl font-bold text-center mb-6">Registering...</h2>
      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Role */}
          <div>
            <span className="font-medium">Select Role :</span>

            <div className="flex gap-6 mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="User"
                  {...register("role", { required: "Role is Required" })}
                />
                User
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Author"
                  {...register("role", { required: "Role is Required" })}
                />
                Author
              </label>
            </div>

            {errors.role && (
              <p className="text-red-500 text-sm">{errors.role.message}</p>
            )}
          </div>

          {/* Name */}
          <div className="flex gap-4">
            <div className="w-full">
              <input
                type="text"
                placeholder="First name"
                className="w-full border p-2 rounded"
                {...register("firstName", { required: "First name required" })}
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div className="w-full">
              <input
                type="text"
                placeholder="Last name"
                className="w-full border p-2 rounded"
                {...register("lastName", { required: "Last name required" })}
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full border p-2 rounded"
              {...register("email", { required: "Email required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full border p-2 rounded"
              {...register("password", { required: "Password required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* Profile Image
          <div>
            <input
              type="file"
              onChange={}
              className="w-full border p-2 rounded"
              {...register("profileImage")}
            />
            {errors.profileImage && (
              <p className="text-red-500 text-sm">
                {errors.profileImage.message}
              </p>
            )}
          </div> */}

          <input
            type="file"
            accept="image/png, image/jpeg"
            {...register("profileImageUrl")}
            onChange={(e) => {
              //get image file
              const file = e.target.files[0];
              // validation for image format
              if (file) {
                if (!["image/jpeg", "image/png"].includes(file.type)) {
                  setError("Only JPG or PNG allowed");
                  return;
                }
                //validation for file size
                if (file.size > 2 * 1024 * 1024) {
                  setError("File size must be less than 2MB");
                  return;
                }
                //Converts file → temporary browser URL(create preview URL)
                const previewUrl = URL.createObjectURL(file);
                setPreview(previewUrl);
                setError(null);
              }
            }}
          />
          {preview && (
            <div className="mt-3 flex justify-center">
              <img
                src={preview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded-full border"
              />
            </div>
          )}
          {/* Button */}
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded font-semibold transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
